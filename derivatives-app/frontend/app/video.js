"use client";
 //https://official-joke-api.appspot.com/random_joke
import { useEffect, useState, useRef } from "react";

export default function HandleVideo({connected}) {
    const API_URL = "https://consoles-instructional-charge-albany.trycloudflare.com" //process.env.NEXT_PUBLIC_API_URL;
    
    
    const [text, setText] = useState("");
    const textRef=useRef("");
    const [result,setResult] =useState("Put in a function (rendering could take up to two minutes)");
    const [received,setReceived]=useState(false);
    const [rendering,setRendering]=useState(false);
    const renderingRef=useRef(false); //from perplexity
    const[render_info,setRender_info]=useState("Waiting for Rendering Information");

    
 
  
  async function handleSubmit(e) 
    
    {
    e.preventDefault(); //to prohibit hard reload
    console.log("a")
    var correct_input=true;
    
      for(let i =0;i<text.length;i++){
        
          
        if (!(Number.isFinite(Number(text[i])) || text[i]=="+" || text[i]=="-" || text[i]=="x")){
          correct_input=false;
          break;
        }
          
        
      }
      if (text.length==0){
        correct_input=false;
      }
    if (correct_input){
    if (connected=="connected"){
        textRef.current=text
        setResult("your request is being handled...")
        setRendering(true)
        renderingRef.current=true;
        
        
        
      }
      else {
        setResult("no connection to the backend, sorry :(")
      }
      
    
    setReceived(false);
    
    const res = await fetch(`${API_URL}/send-text-video`, { //send text to backend
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      
      body: JSON.stringify({ text }),
    });
    
    
    const data = await res.json();
    setResult("finished video");
    setReceived(true);
    setRender_info("Waiting for Rendering Information");
    setRendering(false)
    renderingRef.current=false;
  
  }
    else{
      setRendering(false);
      renderingRef.current=false;
      setRender_info("Waiting for Rendering Information");
      setResult("wrong input");
    }
  }
  
  async function textChange(e) { //change text on typing
    setText(e.target.value);
    setReceived(false);
    setResult("Put in a function (rendering could take up to two minutes)")
    
  }

  useEffect(() => { 
  const interval = setInterval(async () => { //call method every second, by perplexity
    
    if(renderingRef.current==true){
      
      var out_text=textRef.current;
      
      const res = await fetch(`${API_URL}/video_render_info`, { 
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ out_text }),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data){
        setRender_info(data.info+" renders done");
      }
    }
  
  }, 1000);

  return () => clearInterval(interval);
}, []);

 

  
  return (
    
      
      
        <div >
          
          <div className="w-9/10 md:w-2/3 mx-auto">
          
            <h1 className="text-xl md:text-4xl text-cyan-800 font-bold mb-2">Videos</h1>
            <form onSubmit={handleSubmit} className="flex flex-row">
              <input 
                className=" bg-gray-950 text-cyan-800  placeholder-cyan-950 text-xl mr-3 outline-1 outline-cyan-800 w-1/2 md:w-1/4 hover:outline-2 focus:outline-cyan-700 focus:text-cyan-700 focus:outline-2 read-only:bg-gray-500 read-only:outline-gray-600 read-only:text-gray-700 read-only:outline-1"
                value={text}
                readOnly={rendering}
                onChange={(e) => textChange(e)}
                
                placeholder="ex: 2x2+4x"
              />
            <button 
                type="submit" 
                className="bg-gray-950 text-cyan-800 text-xl rounded-md px-2 outline-2 outline-cyan-800 hover:outline-offset-1 hover:outline-3 hover:font-bold active:text-cyan-600 active:outline-cyan-600 disabled:bg-gray-500 disabled:outline-gray-600 disabled:text-gray-700"
                disabled={rendering}
                >
                  Send
            </button>
            </form>
            {rendering&&
            
            <p className="text-xl text-cyan-800 mb-2 mt-2">{render_info}</p>
            }
            <p className="text-xl text-cyan-800 mb-2 mt-2">{result}</p>
            
            

            {//{`${API_URL}/video/${text}`}
            received &&(
                <video  controls className=" aspect-video rounded-2xl outline-3 outline-cyan-800 mx-auto">
                
                    <source src={`${API_URL}/video/${text}`} type="video/mp4" /> 
                    Your browser does not support the video tag.
                    <img src="dings.png"  className=" aspect-video rounded-2xl outline-3 outline-cyan-800 mx-auto"/> 
                </video>
            )}
            
          </div>
        </div>
      
    
  );}