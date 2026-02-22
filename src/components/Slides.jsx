import React, { useState , useRef } from 'react'
import { useContext } from "react";
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'
import { PresentationContext } from "../PresentationContext";
import gsap from 'gsap';
import axios from 'axios';


const Slides = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const hasFetched = useRef(false);
  const { setPresentationData } = useContext(PresentationContext);
  const pastelColors = [
  "#C4F3C4", // mint
  "#E4C1F9", // lavender
  "#BDE0FE", // baby blue
  "#FFD6E0", // soft pink
  "#FFF3B0", // pastel yellow
  "#D0F4DE", // sage
  "#F8C8DC", // blush
  "#CDB4DB"  // muted purple
];

  useEffect(() => {
    const boxes = gsap.utils.toArray(".grid-box");

    const interval = setInterval(() => {
      const randomBox =
        boxes[Math.floor(Math.random() * boxes.length)];

      const randomColor =
        pastelColors[Math.floor(Math.random() * pastelColors.length)];

      gsap.to(randomBox, {
        backgroundColor: randomColor,
        duration: 0.8,
        yoyo: true,
        repeat: 1
      });

    }, 60);

    return () => clearInterval(interval);
  }, []);

  const topic = location.state?.topic;
  const theme = location.state?.aesthetic;
  console.log("STATE:", location.state);
  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    if (!topic || !theme) {
      navigate('/');
      return;
    }

    const fetchData = async () => {
      try {
        const res = await axios.get(
          "https://slides-api-navy.vercel.app/generate-all",
          {
            params: { topic, theme }
          }
        );
        console.log(res.data)
        setPresentationData(res.data);
        navigate('/presentation');
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();

  }, [topic, theme , navigate]);


  return (
    <div className='w-full h-full flex justify-center items-center relative overflow-clip'>
      <h1 className='font-[sharpie] text-3xl md:text-6xl bw:text-[8cqmin] z-2'>Generating Your Presentation</h1>
      <h1 className='font-[sharpie] text-3xl md:text-6xl bw:text-[8cqmin] z-2 text-stagger'>...</h1>

      <div className='w-full h-full absolute md:grid hidden grid-cols-20 grid-rows-10 overflow-clip'>
        {Array.from({ length: 200 }).map((_, i) => (
          <div
            key={i}
            className="grid-box border border-white/10"
          />
        ))}
      </div>
    </div>
  )
}

export default Slides
