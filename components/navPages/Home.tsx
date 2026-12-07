'use client';

import React, { useState } from 'react';
import Lottie from 'lottie-react';
import Typewriter from 'typewriter-effect';
import scrollDownAnimation from '@/public/scroll-down.json';
import { jetbrainsMono } from '@/app/font';
import Image from 'next/image';
import OmImg from "@/public/om.jpg";
import OmImg2 from "@/public/om2.jpg"
import { MapPin } from 'lucide-react';
import Socials from '../Socials';
import { InteractiveHoverButton } from '../ui/interactive-hover-button';
import Tilt from 'react-parallax-tilt';
export function Home() {
    const [isHovered, setIsHovered] = useState(false);

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Om_Prakash_Yadav_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    

    return (
        <div id='home' className="w-full max-w-4xl flex flex-col items-center justify-center px-6 pt-20 pb-16 md:pt-32 md:pb-24 sm:min-h-screen relative">
            <div data-hero-content className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-10 w-full max-w-5xl">
                <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                        <h1 data-hero-title className="text-3xl sm:text-5xl md:text-6xl font-bold">
                            Hey, I&apos;m <span className='text-[#e8390d] whitespace-nowrap'>Om Prakash Yadav</span>
                        </h1>
                        <span
                            className="text-3xl sm:text-4xl md:text-5xl"
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            style={{
                                transformOrigin: '70% 70%',
                                animation: isHovered ? 'wave 1.2s ease-in-out infinite' : 'none',
                                display: 'inline-block',
                            }}
                        >
                        </span>
                    </div>
                    <p data-hero-reveal className={` ${jetbrainsMono.className} flex items-center mt-4 text-[#dd431d] gap-2 text-sm sm:text-lg`}> <MapPin className="w-4 h-4" /> Bangalore, India</p>

                    <span data-hero-reveal className="tailwind-wrapper mt-4 text-lg sm:text-3xl font-medium block text-left text-zinc-800 dark:text-zinc-200">
                        <Typewriter
                            options={{
                                strings: ['FULL-STACK AI ENGINEER', 'MTS 2 @ TESSELL', 'BUILDING AGENTIC AI SYSTEMS', 'LLMs · RAG · LANGGRAPH'],
                                autoStart: true,
                                loop: true,
                                delay: 20,
                                deleteSpeed: 5,
                            }}
                        />
                    </span>

                    <div data-hero-reveal className="flex flex-wrap gap-4 items-center mt-6">
                        <Socials />
                        <InteractiveHoverButton onClick={handleDownload} />
                    </div>


                    {/* <p
                        className={`mt-4 text-sm sm:text-lg dark:text-zinc-500 text-justify leading-relaxed ${jetbrainsMono.className}`}
                    >
                        B.Tech IT student at IIIT Una. MERN stack developer building practical projects and improving problem-solving with DSA in C++.
                    </p> */}
                </div>

                {/* Image Section */}
                <Tilt
                    className="shrink-0 rounded-full"
                    tiltMaxAngleX={14}
                    tiltMaxAngleY={14}
                    perspective={800}
                    scale={1.05}
                    glareEnable
                    glareMaxOpacity={0.35}
                    glareBorderRadius="9999px"
                >
                <div
                    className="w-48 h-48 sm:w-70 sm:h-70 relative shrink-0 rounded-full overflow-hidden transition-all duration-300"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Base image */}
                    <Image
                        src={OmImg}
                        alt="Om Prakash Yadav"
                        fill
                        className={`object-cover rounded-full transition-opacity duration-500 ${isHovered ? "opacity-0" : "opacity-100"
                            }`}
                    />

                    {/* Hover image */}
                    <Image
                        src={OmImg2}
                        alt="Om Prakash Yadav"
                        fill
                        className={`object-cover rounded-full absolute top-0 left-0 transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"
                            }`}
                    />
                </div>
                </Tilt>

            </div>

            {/* Scroll Down Animation */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-14 z-10 hidden md:block">
                <Lottie animationData={scrollDownAnimation} loop />
            </div>
        </div>
    );
}
