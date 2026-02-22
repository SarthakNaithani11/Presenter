import React, { useState , useEffect , useRef} from 'react'
import elegant from '../assets/elegant.mp4';
import minimal from '../assets/minimal.mp4';
import creative from '../assets/creative.mp4';
import gsap from 'gsap';
import TextPlugin from 'gsap/TextPlugin';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(TextPlugin) 

const Hero = () => {
    const [text, setText] = useState("");
    const [aesthetic, setAesthetic] = useState(null);
    const prevMessage = useRef("");
    const textRef = useRef(null);
    const isReady = text.trim() !== "" && aesthetic;
    const prevAesthetic = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        let message = "";

        if (text.trim() === "") {
            message = "Enter A Topic";
        } 
        else if (text.trim() !== "" && !aesthetic) {
            message = "Choose An Aesthetic";
        } 
        else if (text.trim() !== "" && aesthetic) {
            message = "Let's Go";
        }

        if (message !== prevMessage.current) {
            prevMessage.current = message;

            gsap.killTweensOf(textRef.current);
            gsap.to(textRef.current, {
            duration: 1,
            text: message,
            ease: "power2.out"
            });
        }

    }, [text, aesthetic]);
    useEffect(()=>{
        if (prevAesthetic.current) {
            gsap.to(`.color${prevAesthetic.current}`, {
            backgroundColor: "#ffffff",
            duration: 0.3
            });
        }

        if (aesthetic) {
            gsap.to(`.color${aesthetic}`, {
            backgroundColor: "#03594D",
            duration: 0.3
            });
        }
        prevAesthetic.current = aesthetic;
    },[aesthetic]);
    const setCreative = ()=>{
        setAesthetic("Creative")
    }
    const setMinimal = ()=>{
        setAesthetic("Minimal")
    }
    const setElegant = ()=>{
        setAesthetic("Elegant")
    }

    const nextPage = () => {
    if (!isReady) return;

    navigate('/loading', {
        state: { topic: text.trim(), aesthetic }
    });
};
    useEffect(()=>{
        if(isReady){
            gsap.to(textRef.current,{
                color: '#03594D',
                duration: 1,
            })
        }
        else{
            gsap.to(textRef.current,{
                color: 'black',
                duration: 1
            })
        }
    },[isReady])

    
  return (
    <div className='w-full h-full flex items-center justify-center  relative'>
            <button className={`absolute top-13/100 text-5xl sm:text-7xl md:text-7xl medium-height:text-5xl z-10 font-[sharpie] flex items-end transition-all p-0 m-0 w-fit h-fit
                        ${isReady 
                        ? "cursor-pointer styleButton" 
                        : "cursor-not-allowed "}
                    `} ref={textRef}
                    onClick={nextPage}
                    >Enter A Topic
            </button>
            
            <div className='w-full h-full z-2 flex justify-center items-center'>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder=""
                    className="text-5xl text-center border px-3 py-2  outline-none h-[10%] w-full xs:w-8/10 md:w-7/10 bw:w-5/10  shadow-inner shadow-black bg-[#B4E9B4] absolute top-3/10  "
                />
                
                <div className='flex gap-4 md:h-4/10 lg:w-55/100 bw:w-7/10 md:w-9/10 absolute top-5/10 '>
                    <div className='p-1.5 flex-1 cursor-pointer colorCreative' onClick={setCreative}>
                        <div className='w-full h-full flex flex-col bg-white '>
                            <div className='lg:flex-3 md:flex-5  medium-height:flex-5 p-2 overflow-hidden'>
                                <video autoPlay muted loop preload="metadata"
                                src={creative}/>
                            </div>
                            <div className='flex-1 font-[paquito] text-[4.5cqmin] flex items-center justify-center'>
                                CREATIVE
                            </div>
                        </div>
                    </div>
                    <div className='flex-1 p-1.5 cursor-pointer colorMinimal' onClick={setMinimal}>
                        <div className='w-full h-full flex flex-col bg-white'>
                            <div className='lg:flex-3 md:flex-5 medium-height:flex-5 p-2 overflow-hidden'>
                                <video autoPlay muted loop preload="metadata"
                                src={minimal}/>
                            </div>
                            <div className='flex-1 font-[author] text-[4.5cqmin] flex items-center justify-center'>
                                MINIMAL
                            </div>
                        </div>
                    </div>
                        
                    <div className='flex-1 p-1.5 cursor-pointer colorElegant' onClick={setElegant}>
                        <div className='w-full h-full flex flex-col bg-white'>
                            <div className='lg:flex-3 md:flex-5 medium-height:flex-5 p-2 overflow-hidden'>
                                <video autoPlay muted loop preload="metadata"
                                src={elegant}/>
                            </div>
                            <div className='flex-1 font-[bonny] text-[4.5cqmin] flex items-center justify-center'>
                                ELEGANT
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
    </div>
  )
}

export default Hero
