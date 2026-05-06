"use client"
import React from "react";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./MagicButton";
import { FaLocationArrow } from "react-icons/fa";

const Hero = () => {

    const clicked = () => {
        const a = document.createElement("a");
        a.href = "resume.pdf";
        a.download = "Nishkarsh_Dixit_Resume.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    return (
        <div className="pb-20 pt-36">
            <div>
                <Spotlight className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen" fill="white" />
                <Spotlight className="-top-10 -left-full h-[80vh] w-[50vw]" fill="purple" />
                <Spotlight className="-top-28 -left-80 h-[80vh] w-[50vw]" fill="blue" />
            </div>
            <div className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.02] bg-grid-black/[0.2] flex items-center justify-center absolute top-0 left-0">
                <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]">
                </div>
            </div>

            <div className="flex justify-center relative my-20 z-10">
                <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center gap-4">

                    <p className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
                        Full-Stack Web Developer
                    </p>

                    <TextGenerateEffect
                        className="text-center text-[40px] md:text-5xl lg:text-6xl"
                        words="Hi, I&apos;m Nishkarsh — I build things for the web."
                    />

                    <p className="text-center text-white-200 md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
                        Crafting fast, accessible, and visually engaging digital experiences with React, Next.js & TypeScript.
                    </p>

                    <div className="flex gap-4 flex-wrap justify-center">
                        <MagicButton
                            title="Download My Resume"
                            handleClick={clicked}
                            icon={<FaLocationArrow />}
                            position="right"
                        />
                        <a href="#project">
                            <MagicButton
                                title="View My Work"
                                icon={<FaLocationArrow />}
                                position="right"
                            />
                        </a>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Hero
