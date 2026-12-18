"use client";
 //https://official-joke-api.appspot.com/random_joke
import { useEffect, useState, useRef } from "react";

export default function HandleVideo({connected}) {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    
    
    const [text, setText] = useState("");
    const textRef=useRef("");
    const [result,setResult] =useState("Put in a function (rendering could take up to two minutes)");
    const [received,setReceived]=useState(false);
    const [rendering,setRendering]=useState(false);
    const renderingRef=useRef(false); //from perplexity
    const[render_info,setRender_info]=useState("Waiting for Rendering Information");
    const renderRef=useRef("")
    const [load_value,setLoadValue]=useState("-1");
    const [videoUrl,setVideoUrl]=useState(null);
    const [renderTime,setRenderTime]=useState("")
    const [startTime,setStartTime]=useState(0);
    const timeRef=useRef(0);
    const [renderNumber,setRenderNumber]=useState(0);
    const [min,setMin]=useState("");
    const [max,setMax]=useState("");
    const [userInterval,setUserInterval]=useState(false);

    
 
  
  async function handleSubmit(e) 
    
    {
    e.preventDefault(); //to prohibit hard reload
    console.log("a")
    var correct_input=true;
    
      for(let i =0;i<text.length;i++){
        
          
        if (!(Number.isFinite(Number(text[i])) || text[i]=="+" || text[i]=="-" || text[i]=="x" || text[i]=="." || text[i]=="/")){
          correct_input=false;
          break;
        }
          
        
      }
      let shortText=text.replace(" ","");
        if (shortText.length==0){
          correct_input=false;
        }
    if (correct_input){
    if (connected=="connected"){
      if (userInterval){
          console.log(min);
          console.log(max);
          if(Number.isFinite(Number(max)) && Number.isFinite(Number(min))){
            if(!(Number(max)>Number(min))){
              setResult("wrong Interval");
              return;
            }

          }
          else{
            setResult("wrong Interval");
            return;
            
          }
        }
        textRef.current=text
        setResult("your request is being handled...")
        setRendering(true)
        renderingRef.current=true;
        setReceived(false);
        let body;
          if(userInterval){
            body=JSON.stringify({ text:text,min:min,max:max})
          }
          else{
            body=JSON.stringify({ text:text,min:"-1",max:"-1"})
          }
          
        const res = await fetch(`${API_URL}/send-text-video`, { //send text to backend
          method: "POST",
          headers: {
            
            "ngrok-skip-browser-warning": "1",
            "Content-Type": "application/json",
            "bypass-tunnel-reminder": "1",
          },
          
          body: body,
        });
        
        
        const data = await res.json();
        if(data.accepted==true){
            await getVideo(`${API_URL}/video/${text}`);
            setResult("finished video");
            setUserInterval(false);
            setReceived(true);
          }
          else{
            setResult("wrong input in server")
          }
          
          
          
        
        
        setRendering(false)
        setRender_info("Waiting for Rendering Information");
        setLoadValue("-1")
        renderingRef.current=false;
        
        
        
      }
      else {
        setResult("no connection to the backend, sorry :(")
      }
      
    
    
  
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
          "ngrok-skip-browser-warning": "1",
          "bypass-tunnel-reminder": "1",
        },
        body: JSON.stringify({ out_text }),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data){
        if(data.info +" renders done" !=renderRef.current){
          setRender_info(data.info +" renders done" );
          renderRef.current=data.info +" renders done";
          
          timeRef.current=parseInt(data.time);//+2;
          setRenderTime("estimated time remaining: "+String(timeRef.current)+"s");
          setStartTime(timeRef.current)
          setRenderNumber(timeRef.current)
          if (data.info[1]=="/"){
            setLoadValue(data.info[0]);
          }
          else{
            setLoadValue(data.info.slice(0,2));
          }
        }
        else{
          if (timeRef.current>0){
            timeRef.current--;
            setRenderTime("estimated time remaining: "+String(timeRef.current)+"s")
            setRenderNumber(timeRef.current)
          }
        }
      }
    }
  
  }, 1000);

  return () => clearInterval(interval);
}, []);

 async function getVideo(videoUrl) { 
    try {
      let objectUrl;
      
      const response = await fetch(videoUrl,  {
            headers: {
              "ngrok-skip-browser-warning": "1",
              "bypass-tunnel-reminder": "1",
            },
            
          });
          
      if (!response.ok) {
        throw new Error(`Video request failed: ${response.status}`);
      }

      const blob = await response.blob();
      objectUrl = URL.createObjectURL(blob);
      setVideoUrl(objectUrl);
      
    } catch (error) {
      console.error("Could not load video:", error);
      
    }
  }
 async function maxText(e) {
    setMax(e.target.value);
    
  }
  async function minText(e) {
    setMin(e.target.value);
    
  }

  
  return (
    
      
      
        <div >
          
          <div className="w-9/10 md:w-2/3 mx-auto">
          
            <h1 className="text-xl md:text-4xl text-cyan-800 font-bold mb-2 mt-2">Videos</h1>
            <form onSubmit={handleSubmit} className="flex flex-row">
              <input 
                className=" bg-gray-950 text-cyan-800  placeholder-cyan-950 text-xl mr-3 outline-1 outline-cyan-800 w-1/2 md:w-1/4
                 hover:outline-2 focus:outline-cyan-700 focus:text-cyan-700 focus:outline-2
                 disabled:outline-gray-600 disabled:text-gray-700 disabled:outline-1"
                value={text}
                disabled={rendering} 
                onChange={(e) => textChange(e)}
                
                placeholder="ex: 2x2+4x"
              />
            <button 
                type="submit" 
                className="bg-gray-950 text-cyan-800 text-xl rounded-md px-2 outline-2 outline-cyan-800
                  enabled:hover:outline-offset-1 enabled:hover:outline-3 enabled:hover:font-bold
                  active:text-cyan-600 active:outline-cyan-600
                  disabled:outline-gray-600 disabled:text-gray-700 "
                disabled={rendering}
                >
                  Send
            </button>
            </form>
            <div className="flex flex-row mt-4 items-center ">
            <p className="text-xl text-cyan-800 mr-1">set Interval</p>
                <input type="checkbox" 
                className="h-5 w-5 appearance-none mr-3 bg-gray-950 text-cyan-800 text-xl rounded-md px-2 outline-2 outline-cyan-800
              enabled:hover:outline-offset-1 enabled:hover:outline-3 enabled:hover:font-bold
              checked:bg-cyan-600 
              disabled:outline-gray-600 disabled:text-gray-700 "
              onChange={(event) => setUserInterval(event.target.checked)}
              checked={userInterval}
                >

                </input>
                <input 
                className=" bg-gray-950 text-cyan-800  placeholder-cyan-950 text-xl mr-3 outline-1 outline-cyan-800 w-1/3 md:w-1/4
                hover:outline-2 focus:outline-cyan-700 focus:text-cyan-700 focus:outline-2
                disabled:outline-gray-600 disabled:text-gray-700 disabled:outline-1"
                /*value={min}*/
                onChange={(e) => minText(e)}
                disabled={!userInterval}
                placeholder="minmum"
                value={min}
              />
                <input 
                className=" bg-gray-950 text-cyan-800  placeholder-cyan-950 text-xl mr-3 outline-1 outline-cyan-800 w-1/3 md:w-1/4
                hover:outline-2 focus:outline-cyan-700 focus:text-cyan-700 focus:outline-2
                disabled:outline-gray-600 disabled:text-gray-700 disabled:outline-1"
                /*value={max}*/
                onChange={(e) => maxText(e)}
                disabled={!userInterval}
                placeholder="maximum"
                value={max}
              />
            </div>
            
            {rendering&&
            <div>
              <p className="text-xl text-cyan-800 mb-1 mt-2 mx-auto text-center">{render_info }</p>
              <p className="text-xl text-cyan-800 mb-1 mt-2 mx-auto text-center">{renderTime }</p>
              {load_value !="-1" &&
              <div>
              
              <progress
              value={startTime-renderNumber}
              max={startTime}
              className="  w-full h-3 
                [&::-webkit-progress-bar]:bg-gray-950 [&::-webkit-progress-value]:bg-cyan-800
                [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-bar]:rounded-full
                [&::-moz-progress-bar]:bg-cyan-800 "
              >
                
              </progress>
              <progress
              value={load_value}
              max="12"
              className="  w-full h-5 
                [&::-webkit-progress-bar]:bg-gray-950 [&::-webkit-progress-value]:bg-cyan-800
                [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-bar]:rounded-full
                [&::-moz-progress-bar]:bg-cyan-800 "
              >
                
              </progress>
              </div>}
            </div>
            }
            <p className="text-xl text-cyan-800 mb-2 mt-2">{result}</p>
            
            

            {//{`${API_URL}/video/${text}`}
            received &&(
                <video  controls className=" aspect-video rounded-2xl outline-3 outline-cyan-800 mx-auto">
                
                    <source src={videoUrl} type="video/mp4" /> 
                    Your browser does not support the video tag.
                    {/*<img src="dings.png"  className=" aspect-video rounded-2xl outline-3 outline-cyan-800 mx-auto"/> */}
                </video>
            )}
           {connected == "not connected" &&(
              <div>
              <video  controls className=" aspect-video rounded-2xl outline-3 outline-cyan-800 mx-auto mt-4">
                
                  <source src="Derivatives.mp4" type="video/mp4" /> 
                  Your browser does not support the video tag.
                 
              </video>
             
            </div>
            )
          } 
          </div>
        </div>
      
    
  );}