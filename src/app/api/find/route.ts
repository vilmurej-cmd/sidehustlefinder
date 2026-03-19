import { NextResponse } from "next/server";
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "" });
export async function POST(request:Request){
  try{
    const{skills,hours_per_week,availability,income_goal,startup_budget}=await request.json();
    const completion=await openai.chat.completions.create({
      model:"gpt-4o",max_tokens:2000,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are Side Hustle Finder. Match SPECIFIC skills to REALISTIC actionable opportunities. NO MLMs/crypto. At least one with "Time to First Dollar: This week". Vary the 5 hustles. Return JSON: {"hustles":[{"name":"specific name","description":"1-2 sentences","earning_range":{"low":number,"high":number},"hours_per_week":number,"startup_cost":number,"difficulty":"Easy|Medium|Advanced","time_to_first_dollar":"This week|2-4 weeks|1-2 months","why_you":"personalized match","steps":["5 specific steps"],"platforms":["where to find clients"],"pro_tip":"insider tip"}],"total_potential":{"low":number,"high":number}}`},
        {role:"user",content:`Skills: ${skills?.join(", ")}. Hours: ${hours_per_week}/week. Availability: ${availability?.join(", ")}. Income goal: $${income_goal}/month. Budget: $${startup_budget}.`}]
    });
    const c=completion.choices[0]?.message?.content||"{}";
    let result;try{result=JSON.parse(c)}catch{result={hustles:[{name:"Freelance Service",description:"Offer your skills on freelance platforms.",earning_range:{low:500,high:2000},hours_per_week:10,startup_cost:0,difficulty:"Easy",time_to_first_dollar:"This week",why_you:"Your skills are in demand.",steps:["Create profiles on Upwork/Fiverr","Set competitive rates","Apply to 5 jobs today","Deliver quality work","Build reviews"],platforms:["Upwork","Fiverr"],pro_tip:"Start slightly below market rate to build reviews fast."}],total_potential:{low:500,high:2000}}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({hustles:[],total_potential:{low:0,high:0}})}
}
