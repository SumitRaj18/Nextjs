"use client"

import axios from "axios";
import { useState } from "react"

const FileUpload = () => {
  const [file,setFile] =useState();

 const handleSubmit=async(e)=>{
    e.preventDefault();
    const data = new FormData();
    data.set("file",file);
    const result = await axios.post("/api/fileupload",data);
    console.log(result)
 }
  return (
    <div className=" text-center p-8">
        <form action="" method="post" onSubmit={handleSubmit}>
           <input type="file"  name="file" onChange={(e)=>setFile(e.target.files[0])}/> <br />
            <button> Upload </button>
        </form>

    </div>
  )
}

export default FileUpload
