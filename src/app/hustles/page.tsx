"use client";
import { motion } from "framer-motion";
import { ArrowLeft, DollarSign } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getSaved, type Hustle } from "@/lib/store";
export default function HustlesPage(){
  const[saved,setSaved]=useState<Hustle[]>([]);
  useEffect(()=>{setSaved(getSaved())},[]);
  return(<div className="min-h-screen bg-[#111111]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <h1 className="text-2xl font-black mb-6">My Hustles</h1>
    {saved.length===0?(<div className="text-center py-20"><DollarSign size={32} className="text-gray-600 mx-auto mb-3"/><p className="text-gray-500">No saved hustles yet.</p><Link href="/find" className="text-sm mt-2 inline-block" style={{color:"#10B981"}}>Find your first →</Link></div>):(
      <div className="space-y-3">{saved.map((h,i)=>(<motion.div key={h.name+i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.03}} className="glass rounded-xl p-4">
        <p className="font-bold text-sm">{h.name}</p>
        <p className="text-xs text-gray-400 mt-1">${h.earning_range.low}-${h.earning_range.high}/mo · {h.difficulty}</p>
      </motion.div>))}</div>
    )}
  </div></div>);
}
