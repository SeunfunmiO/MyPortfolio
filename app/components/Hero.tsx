"use client"

import { ChevronDown } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const Hero = () => {
    const [isVisible, setIsVisible] = useState(false);


    useEffect(() => {
        setIsVisible(true);
    }, []);

    const scrollToSection = (sectionId: string) => {;
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            id="home"
            className={`min-h-screen flex items-center justify-center px-4 pt-16 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'
                }`}
        >
            <div className="max-w-4xl mx-auto text-center">
                <div className="mb-8 inline-block">
                    <div className="w-32 h-32 mx-auto mt-6 rounded-full bg-linear-to-r from-purple-500 to-pink-500 flex items-center justify-center text-5xl font-bold">
                        CO
                    </div>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                    Cynthia Oluwaseunfunmi Omisore
                </h1>
                <p className="text-2xl md:text-3xl mb-4 text-purple-300">Full Stack Web Developer</p>
                <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                    Crafting elegant digital solutions with modern technologies.
                    Turning ideas into pixel-perfect, high-performance web experiences.
                </p>
                <div className="flex justify-center gap-4 mb-8">
                    <button
                        onClick={() => scrollToSection('projects')}
                        className="px-8 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-full font-semibold hover:scale-105 transition-transform"
                    >
                        View My Work
                    </button>
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="px-8 py-3 border-2 border-purple-400 rounded-full font-semibold hover:bg-purple-900/30 transition-colors"
                    >
                        Get In Touch
                    </button>
                </div>
                <button
                    onClick={() => scrollToSection('about')}
                    className="animate-bounce"
                >
                    <ChevronDown className="w-8 h-8 text-purple-400" />
                </button>
            </div>
        </section>
    )
}

export default Hero