"use client";

import React from 'react';
import Link from 'next/link';
import Header from '@/components/home/Header';
import { ArrowRight, Twitter, Instagram, Facebook, Compass, Star, Users, MapPin } from 'lucide-react';
import { usePaginatedQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import PlanCard from "@/components/dashboard/PlanCard";
import { Button } from '@/components/ui/button';
import { motion } from "framer-motion";
import { SparklesText } from "@/components/magicui/sparkles-text";

const PlannerPage = () => {
    const { results } = usePaginatedQuery(
        api.communityPlans.paginatedPublishedPlans,
        {},
        { initialNumItems: 3 }
    );

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <Header />

            {/* HERO SECTION */}
            <section className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center bg-[#050505]">
                <div className="absolute inset-0 z-0">
                    <motion.div
                        animate={{ opacity: [0.4, 0.6, 0.4] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#7B5FCF] rounded-full blur-[100px] opacity-40 will-change-[opacity]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808030_1px,transparent_1px),linear-gradient(to_bottom,#80808030_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_60%,transparent_100%)] opacity-40" />
                    <div className="absolute inset-0 w-full h-full pointer-events-none">
                        {[...Array(6)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ y: [0, -40, 0], opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
                                className="absolute w-1.5 h-1.5 bg-white rounded-full box-shadow-glow"
                                style={{ top: `${15 + i * 15}%`, left: `${10 + i * 18}%` }}
                            />
                        ))}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/60 to-transparent" />
                </div>

                <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-8 flex flex-col items-center">
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tight drop-shadow-2xl max-w-5xl flex flex-col md:block items-center justify-center gap-2">
                        Your Next Adventure <br className="hidden md:block" /> Starts
                        <span className="inline-block ml-3 transform translate-y-2">
                            <SparklesText text="Here" className="text-5xl md:text-8xl text-[#7B5FCF]" colors={{ first: "#7B5FCF", second: "#FFFFFF" }} />
                        </span>
                    </h1>
                    <p className="text-lg md:text-2xl max-w-2xl mx-auto text-white/90 drop-shadow-md font-light">
                        Let Nomora craft personalized itineraries tailored to your style. Discover hidden gems, plan seamlessly, and travel smarter.
                    </p>
                    <Link href="/dashboard">
                        <Button size="lg" className="bg-[#7B5FCF] hover:bg-[#654DB0] text-white rounded-full px-10 py-7 text-lg font-semibold shadow-lg hover:scale-105 transition-transform shadow-purple-500/20 mt-8">
                            Start Planning Now <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* HOW IT WORKS - Enhanced Motion Graphics */}
            <section className="py-32 bg-white dark:bg-zinc-950/50 overflow-hidden relative">
                {/* Background Grid Animation */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <motion.div
                        className="w-full h-full bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]"
                        animate={{ backgroundPosition: ["0px 0px", "40px 40px"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-24">
                        <h2 className="text-[#7B5FCF] font-bold uppercase tracking-wider text-sm mb-2">Process</h2>
                        <h3 className="text-3xl md:text-5xl font-bold">Your Journey in 3 Steps</h3>
                    </div>

                    <div className="relative max-w-5xl mx-auto">
                        {/* Static Track */}
                        <div className="absolute top-12 left-0 w-full h-1 bg-gray-200 dark:bg-zinc-800 -z-10 rounded-full overflow-hidden">
                            {/* High Visibility Beam */}
                            <motion.div
                                className="w-1/4 h-full bg-[#7B5FCF] shadow-[0_0_15px_#7B5FCF] blur-[2px]"
                                animate={{ x: ["-100%", "400%"] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                style={{ willChange: "transform" }}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {[
                                { num: "01", title: "Dream", desc: "Share your travel preferences", icon: <Star className="w-8 h-8" /> },
                                { num: "02", title: "Refine", desc: "Customize with AI assistance", icon: <Users className="w-8 h-8" /> },
                                { num: "03", title: "Experience", desc: "Embark on your perfect trip", icon: <MapPin className="w-8 h-8" /> }
                            ].map((item, idx) => (
                                <div key={idx} className="flex flex-col items-center text-center group cursor-default">
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        viewport={{ once: true }}
                                        animate={{ y: [0, -15, 0] }}
                                        transition={{
                                            // Entrance
                                            scale: { delay: idx * 0.2, duration: 0.5 },
                                            opacity: { delay: idx * 0.2, duration: 0.5 },
                                            // Loop (Floating) - More noticeable
                                            y: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: idx * 0.3 }
                                        }}
                                        className="w-24 h-24 bg-white dark:bg-zinc-900 border-4 border-[#7B5FCF] rounded-full flex items-center justify-center text-[#7B5FCF] mb-8 shadow-xl relative z-10 transition-colors group-hover:border-blue-500 group-hover:text-blue-500"
                                    >
                                        {item.icon}
                                        <div className="absolute -top-3 -right-3 w-10 h-10 bg-[#7B5FCF] text-white rounded-full text-lg flex items-center justify-center font-bold border-4 border-white dark:border-black group-hover:bg-blue-500 transition-colors">
                                            {item.num}
                                        </div>
                                    </motion.div>
                                    <h4 className="text-2xl font-bold mb-3">{item.title}</h4>
                                    <p className="text-muted-foreground max-w-xs">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* COMMUNITY PLANS - Active Backgrounds */}
            <section className="py-24 bg-gray-50 dark:bg-black relative overflow-hidden">
                {/* Active Floating Shapes */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] border border-dashed border-[#7B5FCF]/20 rounded-full"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] border border-dashed border-blue-500/20 rounded-full"
                    />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <h2 className="text-[#7B5FCF] font-bold uppercase tracking-wider text-sm">Community</h2>
                                <span className="flex h-2 w-2 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                </span>
                                <span className="text-xs text-red-500 font-bold uppercase tracking-widest">Live</span>
                            </div>
                            <h3 className="text-3xl md:text-5xl font-bold">Popular Itineraries</h3>
                        </div>
                        <Link href="/community-plans">
                            <Button variant="outline" className="gap-2 group">
                                View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {results?.map((plan) => (
                            <motion.div
                                key={plan._id}
                                variants={itemVariants}
                                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                                className="w-full relative group"
                            >
                                {/* Hover Glow Effect */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-[#7B5FCF] to-blue-500 rounded-xl opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300 -z-10" />
                                <PlanCard plan={plan} isPublic />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-white dark:bg-zinc-950 border-t py-16 text-sm">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 font-bold text-xl">
                                <Compass className="w-6 h-6 text-[#7B5FCF]" /> Nomora
                            </div>
                            <p className="text-muted-foreground">AI-powered travel planning for everyone.</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Product</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li><Link href="/dashboard" className="hover:text-[#7B5FCF]">Dashboard</Link></li>
                                <li><Link href="/community-plans" className="hover:text-[#7B5FCF]">Community</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Company</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li><Link href="#" className="hover:text-[#7B5FCF]">About</Link></li>
                                <li><Link href="#" className="hover:text-[#7B5FCF]">Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Social</h4>
                            <div className="flex gap-4">
                                <Twitter className="w-5 h-5 text-muted-foreground hover:text-[#7B5FCF] cursor-pointer" />
                                <Instagram className="w-5 h-5 text-muted-foreground hover:text-[#7B5FCF] cursor-pointer" />
                                <Facebook className="w-5 h-5 text-muted-foreground hover:text-[#7B5FCF] cursor-pointer" />
                            </div>
                        </div>
                    </div>
                    <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
                        © {new Date().getFullYear()} Nomora AI.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default PlannerPage;
