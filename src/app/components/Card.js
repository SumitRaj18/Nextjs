"use client"
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React from 'react';


const TaskCard = ({ task }) => {
  const router = useRouter();
  async function DeleteTask() {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.delete(`/api/task/${task._id}`,{
      headers:{
        Authorization: `Bearer ${token} `
      }
    })
    if (res.status==401) {
      alert("Please Login")
    }
     console.log(res);
    alert("Task Deleted");
    router.refresh();
    } catch (error) {
      console.log(error)
    }
  }
  const handleDelete=()=>{
   DeleteTask();
  }
  return (
    <div className="max-w-md w-full bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-5 mb-4">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800 truncate uppercase tracking-tight">
          {task.title}
        </h3>
        <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          Task
        </span>
      </div>

      <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
        {task.description || "No description provided for this task."}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">
            {task.createdBy?.name?.charAt(0) || 'U'}
          </div>
          <span className="text-xs text-gray-500 font-medium">
            Created by {task.createdBy?.name || 'User'}
          </span>
        </div>


   
        <button 
          onClick={handleDelete}
          className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors group"
          title="Delete Task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskCard;