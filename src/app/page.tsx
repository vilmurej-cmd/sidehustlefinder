"use client";
import { motion } from "framer-motion";
import { ArrowRight, DollarSign, TrendingUp } from "lucide-react";
import Link from "next/link";
export default function HomePage(){return(
  <div className="min-h-screen bg-[#111111]">
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
      <div className="absolute inset-0"><div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full blur-[120px]" style={{backgroundColor:"rgba(16,185,129,0.06)"}}/></div>
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="relative z-10 text-center max-w-lg">
        <motion.div className="w-20 h-20 rounded-2xl green-gradient flex items-center justify-center mx-auto mb-8" whileHover={{rotate:5,scale:1.05}}><DollarSign size={36} className="text-white"/></motion.div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">SIDE HUSTLE <span className="green-text">FINDER</span></h1>
        <p className="text-xl text-gray-400 mb-10">Your skills are worth more than your 9-5 pays you.</p>
        <Link href="/find" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl green-gradient text-white font-bold text-lg hover:opacity-90 transition-all group">Find My Hustle <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
      </motion.div>
    </section>
    <section className="py-20 px-4 text-center"><p className="text-gray-400 mb-8">&ldquo;How to make extra money&rdquo; — answered. Specifically. For you.</p>
      <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">{["Writing","Design","Coding","Marketing","Teaching","Photography","Social Media","Excel","Fitness"].map(s=>(<span key={s} className="px-3 py-1.5 rounded-full glass text-xs font-medium">{s}</span>))}</div>
    </section>
    <footer className="border-t border-[#2A2A2A] py-8 px-4 text-center"><p className="text-xs text-gray-500">A <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#10B981] transition-colors">Vilmure Ventures</a> App</p></footer>
  </div>
);}
