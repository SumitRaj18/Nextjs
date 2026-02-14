import jwt from 'jsonwebtoken'
import { NextResponse } from "next/server";

export function proxy(req) { 
    if (req.method == 'GET') {
        return NextResponse.next();
    }
    if (req.method == 'PUT') {
        return NextResponse.next();
    }
    const authHeader = req.headers.get("authorization"); 
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return NextResponse.json(
            { msg: "Please Login" }, 
            { status: 401 }
        );
    }

    const token = authHeader.split(" ")[1];

    try {
          jwt.verify(token, "KingKohli18@");
        
        return NextResponse.next();
    } catch (error) {
        return NextResponse.json(
            { msg: "Invalid or Expired Token" }, 
            { status: 401 }
        );
    }
}

export const config = {
    matcher: ['/api/task/:path*']
}