"use client";
export interface Hustle{name:string;description:string;earning_range:{low:number;high:number};hours_per_week:number;startup_cost:number;difficulty:string;time_to_first_dollar:string;why_you:string;steps:string[];platforms:string[];pro_tip:string}
export function getSaved():Hustle[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("shf_saved")||"[]")}catch{return[]}}
export function saveHustle(h:Hustle){if(typeof window==="undefined")return;const s=getSaved();s.unshift(h);localStorage.setItem("shf_saved",JSON.stringify(s.slice(0,20)))}
export function getDailyCount():number{if(typeof window==="undefined")return 0;return parseInt(localStorage.getItem(`shf_${new Date().toDateString()}`)||"0")}
export function incrementDaily(){if(typeof window==="undefined")return;localStorage.setItem(`shf_${new Date().toDateString()}`,String(getDailyCount()+1))}
