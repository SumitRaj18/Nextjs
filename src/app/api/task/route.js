import Task from "@/lib/models/task";
import ConnectionString from "@/lib/mongodb";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(req) {
    await mongoose.connect(ConnectionString)
    const {title,description,createdBy}= await req.json();
    const tasks = await Task.create({title,description,createdBy});
    return NextResponse.json({msg:'Task Created Successfully',task:tasks})
}

export async function GET(req) {
    await mongoose.connect(ConnectionString);

    // 1. Get the page number from the URL (e.g., /api/tasks?page=1)
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = 10; 
    const skip = (page - 1) * limit;

    // 2. Apply limit and skip to your query
    const allTasks = await Task.find({})
        .populate("createdBy", "name")
        .sort({ createdAt: -1 }) // Usually best to show newest first
        .limit(limit)            // Only get 10
        .skip(skip);             // Skip items from previous pages

    return NextResponse.json({
        msg: 'Task Fetched Success',
        currentPage: page,
        data: allTasks
    });
}

