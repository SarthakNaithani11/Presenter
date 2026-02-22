import React, { useRef, useState } from 'react'
import { useContext, useEffect } from "react";
import { PresentationContext } from "../PresentationContext";
import { useNavigate } from "react-router-dom";
import gsap from 'gsap';
import Slide from './Slide';
import { exportSlidesToPPT } from "./exportPPT";

const Presentation = () => {
  const { presentationData } = useContext(PresentationContext);
  const navigate = useNavigate();
  const [id,setId] = useState(0);
  const containerRef =useRef(null);
  const [current, setCurrent] = useState(0);
  const isAnimating = useRef(false);
  

  useEffect(() => {
  if (!presentationData) {
    navigate('/');
  }
  }, [presentationData, navigate]);

  if (!presentationData) {
    return null; 
  }
  const totalSlides = presentationData.slides.length;

  useEffect(()=> {
    gsap.to("[id^='id']", {
      boxShadow: "0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)",
      backgroundColor: "#82EDA6",
      duration: 0.2
    });

    gsap.to(`#id${id}`, {
      boxShadow: "inset 0px 0px 5px rgba(0,0,0,0.8)",
      backgroundColor: "#B4E9B4",
      duration: 0.5
    });
  },[id])

  useEffect(() => {
    gsap.to(containerRef.current, {
      yPercent: -100 * current,
      duration: 0.8,
      ease: "power3.inOut",
      onStart: () => (isAnimating.current = true),
      onComplete: () => (isAnimating.current = false),
    });
    setId(current)
  }, [current]);

  useEffect(() => {
    const handleWheel = (e) => {
      if (isAnimating.current) return;

      setCurrent(prev => {
        if (e.deltaY > 0 && prev < totalSlides - 1) return prev + 1;
        if (e.deltaY < 0 && prev > 0) return prev - 1;
        return prev;
      });
    };

    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, [totalSlides]);

  return (
    
    <div className='w-full h-full relative flex items-center justify-center'>
      <h1 className='w-8/10 md:h-1/10 absolute top-1/10 left-1/10 bg-[#B4E9B4] shadow-inner shadow-black short-height:text-3xl  text-3xl md:text-4xl p-2 short-height:pt-4 text-center font-[sharpie] '>{presentationData.title}</h1>
      <button className='w-6/10 xs:w-4/10 md:w-2/10 h-1/10 bottom-1/10 bw:left-1/10 bg-black absolute text-white text-3xl hover:bg-neutral-800 transition cursor-pointer' onClick={() => exportSlidesToPPT(presentationData.slides)}>Export as PPT</button>
      <div className='w-2/10 h-5/10 absolute top-3/10 left-1/10 bg-[#82EDA6] border-black border bw:block hidden'>
        {presentationData.slides.map((slide, index) => (
          <p id={`id${index}`} key={index} className="w-full h-1/5 text-2xl p-2 flex items-center justify-start  border-x border shadow shadow-black text-ellipsis whitespace-nowrap overflow-hidden" onClick={()=>{setId(index);setCurrent(index);}}>
            {slide.title}
          </p>
        ))}
      </div>
      <div className='md:block hidden aspect-video w-3/10 bw:w-55/100 medium-height:w-35/100  short:w-45/100 medium:w-55/100 bg-white md:top-35/100 bw:top-30/100  lg:top-25/100 left-35/100 bw:absolute shadow-inner shadow-black  overflow-hidden'>
        <div className='w-full h-full flex flex-col' ref={containerRef}>
          {presentationData.slides.map((slide)=>(
            <div className='w-full h-full shrink-0 p-1'><Slide slide={slide}/></div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Presentation
