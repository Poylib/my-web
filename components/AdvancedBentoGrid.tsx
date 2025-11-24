'use client';

import { useRef, useState, ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, Twitter, ArrowUpRight, MapPin, Globe } from 'lucide-react';

function TiltCard({ children, className = "", onClick }: { children: ReactNode, className?: string, onClick?: () => void }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            style={{
                rotateY,
                rotateX,
                transformStyle: "preserve-3d",
            }}
            className={`relative rounded-xl bg-zinc-900/50 border border-white/10 overflow-hidden group cursor-pointer ${className}`}
        >
            <div 
                style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }} 
                className="absolute inset-4 md:inset-8 z-10 flex flex-col justify-between"
            >
                {children}
            </div>
            
            {/* Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        </motion.div>
    );
}

export function AdvancedBentoGrid() {
    return (
        <section className="py-32 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px]">
                
                {/* 2x2 Main Project (Video) */}
                <TiltCard className="md:col-span-2 md:row-span-2 bg-zinc-800">
                    <div className="absolute inset-0 z-0">
                        {/* Video Placeholder */}
                        <div className="w-full h-full bg-gradient-to-br from-purple-900/20 to-indigo-900/20" />
                        {/* <video autoPlay muted loop className="w-full h-full object-cover opacity-50" src="..." /> */}
                    </div>
                    <div className="relative z-20 h-full flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <span className="px-3 py-1 rounded-full border border-white/20 bg-black/20 backdrop-blur-md text-xs">Featured</span>
                            <ArrowUpRight className="w-6 h-6 text-zinc-400" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold mb-2">Lumina UI</h3>
                            <p className="text-zinc-400 text-sm">Next-gen component library for React</p>
                        </div>
                    </div>
                </TiltCard>

                {/* 2x1 Map / Location */}
                <TiltCard className="md:col-span-2 md:row-span-1 bg-zinc-900">
                    <div className="flex flex-col h-full justify-between">
                         <div className="flex justify-between items-start">
                            <MapPin className="w-5 h-5 text-zinc-500" />
                            <div className="flex gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-xs text-zinc-500 uppercase">Seoul, KR</span>
                            </div>
                        </div>
                        <div className="w-full h-20 mt-4 rounded-lg bg-zinc-800 border border-white/5 flex items-center justify-center overflow-hidden relative">
                             {/* Abstract Map Visualization */}
                             <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                        </div>
                    </div>
                </TiltCard>

                {/* 1x1 Social: Github */}
                <TiltCard className="md:col-span-1 md:row-span-1 bg-black">
                    <div className="flex flex-col h-full justify-center items-center gap-4">
                        <Github className="w-10 h-10 text-white" />
                        <p className="text-sm text-zinc-500">@creative-dev</p>
                    </div>
                </TiltCard>

                {/* 1x1 Social: Twitter */}
                <TiltCard className="md:col-span-1 md:row-span-1 bg-[#000000]">
                    <div className="flex flex-col h-full justify-center items-center gap-4">
                        <Twitter className="w-10 h-10 text-[#1DA1F2]" />
                        <p className="text-sm text-zinc-500">Follow me</p>
                    </div>
                </TiltCard>

                {/* 2x1 Blog Post */}
                 <TiltCard className="md:col-span-2 md:row-span-1 bg-zinc-900">
                    <div className="flex flex-col h-full justify-between">
                        <span className="text-xs text-zinc-500 uppercase">Latest Writing</span>
                        <div>
                            <h4 className="text-lg font-medium line-clamp-1">The Future of React Server Components</h4>
                            <p className="text-xs text-zinc-500 mt-1">Oct 24 • 5 min read</p>
                        </div>
                    </div>
                </TiltCard>

                {/* 1x1 Tech Stack */}
                <TiltCard className="md:col-span-1 md:row-span-1 bg-zinc-900">
                    <div className="h-full flex flex-col justify-between">
                         <span className="text-xs text-zinc-500 uppercase">Stack</span>
                         <div className="flex flex-wrap gap-2">
                            <span className="text-xl">⚛️</span>
                            <span className="text-xl">▲</span>
                            <span className="text-xl">🎨</span>
                         </div>
                    </div>
                </TiltCard>
                
                {/* 1x1 Available for Work */}
                <TiltCard className="md:col-span-1 md:row-span-1 bg-green-900/20 border-green-500/20">
                    <div className="h-full flex flex-col justify-center items-center gap-2">
                        <div className="relative">
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-500 animate-ping" />
                        </div>
                        <p className="text-sm font-medium text-green-400">Available</p>
                    </div>
                </TiltCard>

            </div>
        </section>
    );
}

