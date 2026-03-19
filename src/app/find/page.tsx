"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Bookmark, ChevronDown, ChevronUp, Clock, DollarSign, Flame, Zap } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { getDailyCount, incrementDaily, saveHustle, type Hustle } from "@/lib/store";
const allSkills=["Writing","Design","Photography","Video","Social Media","Excel","Data Entry","Coding","Marketing","Sales","Teaching","Cooking","Fitness","Handyman","Driving","Organization","Customer Service","Languages","Music","Arts/Crafts","Other"];
const diffColors:Record<string,string>={Easy:"#22C55E",Medium:"#F59E0B",Advanced:"#EF4444"};
type Phase="input"|"loading"|"result"|"paywall";
export default function FindPage(){
  const[phase,setPhase]=useState<Phase>("input");
  const[skills,setSkills]=useState<string[]>([]);
  const[hours,setHours]=useState(10);
  const[availability,setAvailability]=useState<string[]>(["Flexible"]);
  const[goal,setGoal]=useState(1000);
  const[budget,setBudget]=useState(0);
  const[hustles,setHustles]=useState<Hustle[]>([]);
  const[total,setTotal]=useState({low:0,high:0});
  const[expanded,setExpanded]=useState<string|null>(null);
  const toggleSkill=(s:string)=>setSkills(prev=>prev.includes(s)?prev.filter(x=>x!==s):[...prev,s]);
  const toggleAvail=(a:string)=>setAvailability(prev=>prev.includes(a)?prev.filter(x=>x!==a):[...prev,a]);
  const find=async()=>{
    if(skills.length===0)return;
    if(getDailyCount()>=2){setPhase("paywall");return}
    setPhase("loading");
    try{
      const res=await fetch("/api/find",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({skills,hours_per_week:hours,availability,income_goal:goal,startup_budget:budget})});
      const data=await res.json();
      setHustles(data.hustles||[]);setTotal(data.total_potential||{low:0,high:0});incrementDaily();setPhase("result");
    }catch{setPhase("input")}
  };
  return(
    <div className="min-h-screen bg-[#111111]">
      <div className="flex items-center justify-between px-4 py-4"><Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm"><ArrowLeft size={16}/>Back</Link><span className="text-xs text-gray-500">{2-getDailyCount()} searches left</span></div>
      <div className="max-w-lg mx-auto px-4 pb-20">
        <AnimatePresence mode="wait">
          {phase==="input"&&(<motion.div key="input" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="mt-4 space-y-6">
            <div className="text-center"><DollarSign size={24} style={{color:"#10B981"}} className="mx-auto mb-3"/><h1 className="text-2xl font-black mb-1">Find Your Hustle</h1></div>
            <div><p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Your Skills</p><div className="flex flex-wrap gap-2">{allSkills.map(s=>(<button key={s} onClick={()=>toggleSkill(s)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${skills.includes(s)?"green-gradient text-white":"glass text-gray-400"}`}>{s}</button>))}</div></div>
            <div><p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Hours/Week</p><div className="flex gap-2">{[5,10,15,20,30].map(h=>(<button key={h} onClick={()=>setHours(h)} className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${hours===h?"green-gradient text-white":"glass text-gray-400"}`}>{h}h</button>))}</div></div>
            <div><p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Monthly Goal</p><div className="flex gap-2">{[500,1000,2500,5000,10000].map(g=>(<button key={g} onClick={()=>setGoal(g)} className={`flex-1 py-2 rounded-xl text-[10px] font-bold transition-all ${goal===g?"green-gradient text-white":"glass text-gray-400"}`}>${g>=1000?`${g/1000}k`:g}</button>))}</div></div>
            <div><p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Startup Budget</p><div className="flex gap-2">{[0,100,500,1000].map(b=>(<button key={b} onClick={()=>setBudget(b)} className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${budget===b?"green-gradient text-white":"glass text-gray-400"}`}>{b===0?"$0":`<$${b}`}</button>))}</div></div>
            <button onClick={find} disabled={skills.length===0} className="w-full py-3.5 rounded-xl green-gradient text-white font-bold text-lg disabled:opacity-30">💰 Find My Hustles</button>
          </motion.div>)}
          {phase==="loading"&&(<motion.div key="loading" initial={{opacity:0}} animate={{opacity:1}} className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <motion.div animate={{rotate:360}} transition={{duration:1.5,repeat:Infinity,ease:"linear"}}><DollarSign size={40} style={{color:"#10B981"}}/></motion.div>
            <p className="text-sm text-gray-400">Scanning opportunities...</p>
          </motion.div>)}
          {phase==="result"&&(<motion.div key="result" initial={{opacity:0}} animate={{opacity:1}} className="mt-4 space-y-4">
            <div className="text-center mb-4"><h2 className="text-xl font-black">Your Hustles</h2><p className="text-sm text-gray-400">5 opportunities matched to your skills</p></div>
            {hustles.map((h,i)=>{const isExp=expanded===h.name;return(
              <motion.div key={h.name} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}} className="glass rounded-xl overflow-hidden">
                <button onClick={()=>setExpanded(isExp?null:h.name)} className="w-full p-4 text-left">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1"><p className="font-black text-sm">{h.name}</p><p className="text-xs text-gray-400 mt-0.5">{h.description}</p></div>
                    {isExp?<ChevronUp size={16} className="text-gray-400"/>:<ChevronDown size={16} className="text-gray-400"/>}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#10B98120] text-[#10B981] tabular">${h.earning_range.low}-${h.earning_range.high}/mo</span>
                    <span className="text-xs px-2 py-0.5 rounded-full glass">{h.hours_per_week}h/wk</span>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{backgroundColor:`${diffColors[h.difficulty]||"#F59E0B"}20`,color:diffColors[h.difficulty]||"#F59E0B"}}>{h.difficulty}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#3B82F620] text-[#3B82F6]">{h.time_to_first_dollar}</span>
                  </div>
                </button>
                {isExp&&(<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} className="px-4 pb-4 space-y-3">
                  <div><p className="text-xs text-[#10B981] mb-1">Why this matches you:</p><p className="text-sm text-gray-400">{h.why_you}</p></div>
                  <div><p className="text-xs text-[#10B981] mb-1">5 Steps to Start:</p>{h.steps?.map((s,j)=><p key={j} className="text-sm text-gray-300 mb-1">{j+1}. {s}</p>)}</div>
                  {h.platforms?.length>0&&<div><p className="text-xs text-gray-400">Platforms: {h.platforms.join(", ")}</p></div>}
                  <div className="glass rounded-lg p-3"><p className="text-xs text-[#FBBF24]">💡 {h.pro_tip}</p></div>
                  <button onClick={()=>saveHustle(h)} className="w-full py-2 rounded-lg glass text-xs font-medium flex items-center justify-center gap-1.5"><Bookmark size={12}/>Save Hustle</button>
                </motion.div>)}
              </motion.div>
            )})}
            {total.low>0&&<div className="glass rounded-xl p-4 text-center"><p className="text-xs text-gray-400 mb-1">Total Monthly Potential</p><p className="text-xl font-black tabular" style={{color:"#10B981"}}>${total.low.toLocaleString()} - ${total.high.toLocaleString()}</p></div>}
            <button onClick={()=>setPhase("input")} className="w-full py-3 rounded-xl green-gradient text-white font-bold">Generate 5 More</button>
          </motion.div>)}
          {phase==="paywall"&&(<motion.div key="paywall" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6"><span className="text-5xl">💰</span><h2 className="text-2xl font-black">Daily limit reached</h2><p className="text-gray-400">2 free searches per day.</p><div className="glass rounded-xl p-6 w-full max-w-xs"><p className="font-bold mb-1">Go Pro — $3.99/mo</p><button className="w-full py-2.5 rounded-lg green-gradient text-white font-bold text-sm opacity-60 cursor-not-allowed mt-3">Coming Soon</button></div><Link href="/" className="text-sm text-gray-500 hover:text-white">← Home</Link></motion.div>)}
        </AnimatePresence>
      </div>
    </div>
  );
}
