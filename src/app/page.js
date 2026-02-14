import TaskCard from "./components/Card";
import styles from "./page.module.css";
import axios from "axios";

async function GetTasks() {
  try {
    const res = await axios.get("http://localhost:3000/api/task");
    console.log(res.data.data)
    return res.data.data; 
  } catch (error) {
    console.error("Fetch error:", error);
    return []; 
  }
}

export default async function Home() {
  const tasks = await GetTasks();

  return (
    <div className="py-10 px-5"> 
    <h1 className="text-2xl text-center">All Tasks</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-3">
      {tasks && tasks.length > 0 ? (
        tasks.map((item) => (
          <TaskCard key={item._id} task={item} /> // Pass 'item' here!
        ))
      ) : (
        <p>No tasks found. Time to relax!</p>
      )}
    </div>
    </div>
  );
}