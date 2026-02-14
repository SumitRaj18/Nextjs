import User from "@/lib/models/user";
import ConnectionString from "@/lib/mongodb";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(req) {
    await mongoose.connect(ConnectionString);
    const {name,email,password}= await req.json();
   const user = await User.create({name,email,password});
   console.log(user)
   return NextResponse.json({msg:'User Created'})
}

export async function GET(req){
    
    const user = await User.find();
    return NextResponse.json(user)
}