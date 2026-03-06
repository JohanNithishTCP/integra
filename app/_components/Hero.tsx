"use client";

import { useState } from "react";
import { ChevronRight, ChevronLeft, ChevronsDown } from "lucide-react";

// Add your video URLs here
const heroVideos = [
    "https://cdn.clinicalvisuals.com/medical/gynhealth/gynecology.webm",
    "https://cdn.clinicalvisuals.com/medical/gynhealth/obstetrics.webm",
    "https://cdn.clinicalvisuals.com/medical/gynhealth/infertility.webm",
    "https://cdn.clinicalvisuals.com/medical/gynhealth/breast_symptoms.webm",
];

export default function Hero() {
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

    const handleVideoEnd = () => {
        setCurrentVideoIndex((prev) => (prev + 1) % heroVideos.length);
    };

    const prevSlide = () => {
        setCurrentVideoIndex((prev) => (prev - 1 + heroVideos.length) % heroVideos.length);
    };

    const nextSlide = () => {
        setCurrentVideoIndex((prev) => (prev + 1) % heroVideos.length);
    };

    return (
        <section className="relative w-full h-screen rounded-[2.5rem] overflow-hidden flex items-center justify-center shadow-xl">
            {/* Video Background */}
            <div className="absolute inset-0 bg-[#011B55]">
                <video
                    key={currentVideoIndex}
                    src={heroVideos[currentVideoIndex]}
                    autoPlay
                    muted
                    playsInline
                    onEnded={handleVideoEnd}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#011B55]/80 via-[#023399]/50 to-transparent z-10" />
            </div>

            {/* Content */}
            <div className="relative z-20 w-full px-6 md:px-12 flex items-center justify-between">
                {/* Left Arrow */}
                <button
                    onClick={prevSlide}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md flex items-center justify-center text-white transition-colors shadow-sm shrink-0"
                >
                    <ChevronLeft className="w-6 h-6 mr-0.5" />
                </button>

                {/* Text Area */}
                <div className="flex-1 px-8 md:px-16 max-w-2xl text-left">
                    <h1 className="text-4xl md:text-[44px] font-bold leading-[1.2] text-white mb-6 tracking-tight drop-shadow-2xl">
                        Purpose In Motion: Turning<br />
                        Integrity into Impact
                    </h1>
                    <p className="text-[13px] md:text-sm text-white/90 leading-relaxed mb-8 max-w-lg">
                        Whether running a race, volunteering, or ensuring the highest standards in
                        compliance, Alyse Phillips, senior compliance specialist, reflects on what it
                        means to live our purpose
                    </p>

                    <button className="group pl-5 pr-1.5 py-1.5 rounded-full bg-[#43C056] hover:bg-[#38A849] text-white text-[13px] font-semibold flex items-center gap-3 transition-all shadow-md w-fit">
                        Search Specialist
                        <span className="w-6 h-6 rounded-full bg-white text-[#43C056] flex items-center justify-center group-hover:bg-zinc-50 transition-colors shadow-sm">
                            <ChevronRight className="w-4 h-4 ml-0.5" strokeWidth={3} />
                        </span>
                    </button>
                </div>

                {/* Right Arrow */}
                <button
                    onClick={nextSlide}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md flex items-center justify-center text-white transition-colors shadow-sm shrink-0"
                >
                    <ChevronRight className="w-6 h-6 ml-0.5" />
                </button>
            </div>

            {/* Slide Dots */}
            <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
                {heroVideos.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentVideoIndex(i)}
                        className={`rounded-full transition-all duration-300 ${i === currentVideoIndex
                            ? "w-6 h-2 bg-[#43C056]"
                            : "w-2 h-2 bg-white/40 hover:bg-white/70"
                            }`}
                    />
                ))}
            </div>

            {/* Down arrow indicator */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[#43C056] text-[13px] font-bold tracking-wider cursor-pointer hover:text-[#38A849] transition-colors z-20">
                <ChevronsDown className="w-4 h-4 animate-bounce" strokeWidth={3} />
                About Us
                <ChevronsDown className="w-4 h-4 animate-bounce" strokeWidth={3} />
            </div>
        </section>
    );
}
