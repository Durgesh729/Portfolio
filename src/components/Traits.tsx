"use client";
import React, { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import './Traits.css';
import { DotLottieReact, setWasmUrl, type DotLottie } from "@lottiefiles/dotlottie-react";

setWasmUrl("/dotlottie-player.wasm");

interface Trait {
    title: React.ReactNode;
    desc: string;
    lottieUrl?: string;
    imageUrl?: string;
    rawTitle?: string; // For key or comparison if needed, though index is fine here
}

const traitsData: Trait[] = [
    {
        title: "Problem Solver",
        desc: "Treating problems as technical challenges.",
        lottieUrl: "/lottie/problem-solver.lottie"
    },
    {
        title: "Adaptive",
        desc: "Stay updated with rapidly changing tech.",
        lottieUrl: "/lottie/adaptive.lottie"
    },
    {
        title: "Team Player",
        desc: "Contributing to shared codebases.",
        imageUrl: "/team-player.png"
    },
    {
        title: <>Innovation <br /> &nbsp;&nbsp;Focused</>,
        desc: "Seek knowledge and contribute ideas.",
        lottieUrl: "/lottie/innovation-focused.lottie"
    },
    {
        title: "Time Management",
        desc: "Prioritize tasks and meet deadlines fast.",
        lottieUrl: "/lottie/time-management.lottie"
    },
    {
        title: "Accountability",
        desc: "Own mistakes, accept blame, and offer solutions.",
        lottieUrl: "/lottie/accountability.lottie"
    },
];

const TraitsCard: React.FC = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const dotLottieRefs = useRef<(DotLottie | null)[]>([]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%", // Animation starts when top of container hits 80% viewport height
                    end: "bottom 20%", // Reverses when bottom passes 20%
                    toggleActions: "play reverse play reverse",
                    // markers: true, // Uncomment for debugging
                }
            });

            tl.from(cardsRef.current, {
                x: -100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.inOut", // ease-in-out
                clearProps: "all" // Clean up styles after animation prevents conflict with hover effects if any
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="card-container" ref={containerRef}>
            {traitsData.map((trait, index) => (
                <div
                    key={index}
                    ref={(el) => { cardsRef.current[index] = el }}
                    className="card-item cursor-target"
                    data-desc={trait.desc}
                    onMouseEnter={() => {
                        setHoveredIndex(index);
                        dotLottieRefs.current[index]?.play();
                    }}
                    onMouseLeave={() => {
                        setHoveredIndex(null);
                    }}
                >
                    {(trait.lottieUrl || trait.imageUrl) && (
                        <div style={{
                            position: 'absolute',
                            top: '10%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '80px',
                            height: '80px',
                            zIndex: 10,
                            pointerEvents: 'none',
                            opacity: hoveredIndex === index ? 1 : 0,
                            transition: 'opacity 0.25s ease'
                        }}>
                            {trait.imageUrl ? (
                                <img
                                    src={trait.imageUrl}
                                    alt={typeof trait.title === 'string' ? trait.title : 'Trait icon'}
                                    width={80}
                                    height={80}
                                    loading="eager"
                                    decoding="async"
                                    className="w-full h-full object-contain"
                                />
                            ) : (
                                <DotLottieReact
                                    src={trait.lottieUrl}
                                    loop={true}
                                    autoplay={true}
                                    renderConfig={{ freezeOnOffscreen: false }}
                                    dotLottieRefCallback={(instance) => {
                                        dotLottieRefs.current[index] = instance;
                                    }}
                                />
                            )}
                        </div>
                    )}
                    <span className="title">{trait.title}</span>
                </div>
            ))}
        </div>
    );
};

export default TraitsCard;
