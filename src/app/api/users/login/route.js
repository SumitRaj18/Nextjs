import User from "@/lib/models/user";
import ConnectionString from "@/lib/mongodb";
import mongoose from "mongoose";
import jwt from 'jsonwebtoken'
import { NextResponse } from "next/server";

export async function POST(req) {
    await mongoose.connect(ConnectionString);
    const {email,password}= await req.json();
   const user = await User.findOne({email,password});
   const token = jwt.sign(
    {userId: user._id, userEmail: user.email},
    "KingKohli18@",
    {expiresIn:'24h'}
   )
   console.log(user)
   return NextResponse.json({msg:'User LoggedIn',token:token,user:user})
}

