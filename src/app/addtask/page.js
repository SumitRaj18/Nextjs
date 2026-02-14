"use client"
import { useAuth } from "@/context/AuthContext";
import axios from "axios"
import { useState } from "react"

const AddTask = () => {
    const [formData, setFormData] = useState({ title: '', description: '' });
    const { user } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

   async function TaskAdd() {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Session expired. Please login again.");
        return;
    }

    const payload = {
        ...formData,
        createdBy: user?._id
    };

    try {
        const res = await axios.post("/api/task", payload, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        
        console.log(res.data);
        alert("Task added successfully!");
        
        // 2. Clear form ONLY on success
        setFormData({ title: '', description: '' });
        
    } catch (error) {
        // If middleware returns "Please Login", handle it here
        const errorMsg = error.response?.data?.msg || "Something went wrong";
        alert(errorMsg);
        console.log("Error details:", errorMsg);
    }
}

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user) return alert("Please login first");
        TaskAdd();
        setFormData({ title: '', description: '' });
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 my-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Task</h2>
            
            <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                    <input 
                        type="text" 
                        onChange={handleChange} 
                        name="title" 
                        value={formData.title} 
                        placeholder="e.g. Finish Next.js project" 
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea 
                        onChange={handleChange} 
                        name="description" 
                        value={formData.description} 
                        placeholder="What needs to be done?" 
                        rows="3"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                        required
                    />
                </div>
                


                <button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                >
                    Add Task
                </button>
            </form>
        </div>
    )
}

export default AddTask;