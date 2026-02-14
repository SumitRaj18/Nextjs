import Task from "@/lib/models/task";
import ConnectionString from "@/lib/mongodb";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
    try {
        await mongoose.connect(ConnectionString);
        
        const { id } = await params;

        if (!id) {
            return NextResponse.json({ msg: "ID is required" }, { status: 400 });
        }

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return NextResponse.json({ msg: "Task not found" }, { status: 404 });
        }

        return NextResponse.json({ msg: 'Task Deleted Successfully' });
    } catch (error) {
        return NextResponse.json({ msg: "Error deleting task", error: error.message }, { status: 500 });
    }
}

export async function PUT(req,{params}) {
    await mongoose.connect(ConnectionString)
    const {id} = await params;
    const body = await req.json();
    if (!id) {
        return NextResponse.json({mas:'Invalid'})
    }
    const task = await Task.findByIdAndUpdate(id,body,{new:true});

    if (!task) {
        return NextResponse.json({msg:'Task Not found'})
    }
    return NextResponse.json({msg:'Task Updated Successfully'})

}