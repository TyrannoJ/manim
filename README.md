# This is a Python Derivative plotter made with manim

## Go to the website

Go [here](https://manim-ochre.vercel.app/) and put in the functions, but be warned the video can take like a minute or two to render and I'm still testing so something could go wrong, you'll find instructions on what to input and what it means farther below. Or press the need help button for instructions

## What does it do?

There are two main codes here.
- useful_derivatives.py
- derivatives_simple.py

With both you can basically do the same
1. Give it a simple polynomial function as a String like "2x4+3x2"
2. It calculates the first and second derivatives of the function
3. It plots all of them
4. It shows you all their zero points
5. It shows you the Extremes and Turning points of the function

The only difference between the two is, that the simple version only shows all that to you while the other one animates it 
[look at the program outputs here](https://tyrannoj.github.io/manim/index.html)

## What do the results mean:

### in the picture version 
- blue line: main function 
- blue dots: zeros of the main function 
- green line: the first derivative function 
- green dots: extremes of the main function (TIP=local minimum,HOP=local maxiumum,TEP=middle points with zero slope)
- red line: second derivative function 
- red dots: turning points of the main function
- purple is where the main function is curved to the left
- yellow is where the main function is curved to the right

### in the animation

- First it animates the main function and it's zeros in blue
- then the first derivative function and it's zeros in green
- then the second derivative function and it's zeros in red
- Afterwards it shows you the extremes in Blue (TIP=local minimum,HOP=local maxiumum,TEP=middle points with zero slope)
- And then the turns in Blue and the curvature of the function purple=left yellow=right and the turning points

## How can you do it yourself

Note: I could only test this on windows so i dont't know if it'll work on any other os, but I had perplexity give me the ffmpeg installs for the others and i hope it works there too

### install ffmpeg
- as this package uses manim you first have to install ffmpeg:
#### Windows

```powershell
winget install Gyan.FFmpeg
```

#### macOS

```bash
brew install ffmpeg
```

#### Ubuntu / Debian

```bash
sudo apt update
sudo apt install ffmpeg
```

#### Fedora

```bash
sudo dnf install ffmpeg
```

Then open a new terminal and confirm:

```bash
ffmpeg -version
```
### install and run package


- You can simply run 
```pip install manim-derivative-plotter ```
- Then you can run 
```python -c "from manim_derivative_plotter import render_picture; render_picture()"``` for an image 
- and 
```python -c "from manim_derivative_plotter import render_animation; render_animation()" ```for a video.
- to Input your function you just type it in the command prompt 
- Input style for functions: *coefficient*x*power*+*next-coefficien*x*next-power*...
- **A few examples:**
1. 2x3 
2. -x3+4x2
3. 4.2x4+x
4. -2.5x6-x2+3

## How did I build it
I used *manim* to animate and *sympy* for the zero points, so a big thanks to Grant Sanderson from 3blue1brown. I used perplexity and a little GitHub Copilot for research especially for specific manim functions and to write a few little functionalities with syntaxes I didn't know but never more than 2-3 lines and a lot of help on the package structure. I also used it to understand the errors that were output.
This is my first manim project and I'm quite happy with how it turned out and I plan to do more.

I built the website with next.js hosted on vercel and fastapi and uvicorn hosted on my Ubuntu laptop, for styling I used TailwindCSS, also thanks to [this project](https://github.com/saishreyansh28-ux/Slack-Bot-Stardance) for showing me the joke api.

The backend code on the laptop lies in another [repository](https://github.com/TyrannoJ/manim-backend)



## to Do (for future reference)
- maybe make interactive
- for anyone wondering about other python scripts about other topics, I'm planning to turn this into a broader project with more manim content
- fix rendering errors (no text clipping)
- just let the users get the values
- show users video is rendering 
- only one input field
- scan through files before rendering new
- better termination if sth went wrong
- half points when on same place
- auto input fix tool
- close inputs while rendering 
- scale axes to less than one
- handwriting?
- klammern, sinus, usw.
- tree diagrams
- locally runnable version- more stuff in case of down 
- clear json file sometime
- clear video files sometime
- fix disappearing axes
- handle timeout error on two renders
- track whole time
- include typst and other code in time calculations
- stop render button
- user interval input
- better input error detection 2.2.x2
- input component
- fractions:
- real handling as fractions
- make get requests work



## half to do
- copy button
- error catching at input

## Remember
-Build: python -m build   
-Upload: python -m twine upload dist/* --verbose

## solutions:
- fix help button position. fixed instead of absolute