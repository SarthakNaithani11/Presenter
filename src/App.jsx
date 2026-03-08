import { useState } from 'react'
import Hero from './components/Hero'
import Slides from './components/Slides'
import Presentaion from './components/Presentation'
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { SpeedInsights } from '@vercel/speed-insights/react';
gsap.registerPlugin(TextPlugin);


function App() {
  const textRef = useRef(null);
  const [trigger,setTrigger]= useState(true)
  const navigate = useNavigate();
  useEffect(() => {
    gsap.to(textRef.current,{
      text: "Professionals",
      duration: 0.7,
      onComplete: anyone
    },"+=0.8")
  }, [trigger]);

  const anyone =()=>{
    gsap.to(textRef.current,{
      text: "Anyone",
      duration:0.7,
      onComplete: student
    },"+=0.8")
  }

  const student =()=>{
    gsap.to(textRef.current,{
      text: "Students",
      duration: 0.85,
      onComplete: ()=>{setTrigger(!trigger)}
    },"+=0.8")
  }
  const home = ()=>{
    navigate('/')
  }

  return (
    <div className='w-screen h-screen flex flex-col bg-white p-5'>
        <div className='w-full md:flex-6 flex-9 bg-[#82EDA6] rounded-3xl relative'>
          <div className="z-0 pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] md:bg-[size:5%_10%] ">
            </div>
          <div className='w-full h-full'>
            <Routes>
              <Route path="/" element={<Hero />} />
              <Route path="/loading" element={<Slides />} />
              <Route path="/presentation" element={<Presentaion />} />
            </Routes>
          </div>
        </div>
        <div className='flex-1 flex bw:justify-between justify-center'>
            <h1 className='text-[13cqmin] badeen-display-regular inline-block leading-none cursor-pointer'onClick={home}>PRESENTER</h1>
            <div className='bw:flex hidden flex-col h-full justify-end'>
                <p className='font-[satoshi] text-[3cqmin] block'>AI Powered Presentation</p>
                <div className='font-[satoshi] text-[3cqmin] flex gap-2 '>
                  <p >Maker For </p>
                  <p ref={textRef}>Students</p>
                </div>
                  
            </div>
        </div>
        <SpeedInsights />
    </div>
  )
}

export default App
