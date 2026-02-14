import mongoose from "mongoose";
const TaskSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"usernext"
    }
},{
    timestamps:true
})
const Task = mongoose.models.Task || mongoose.model("Task",TaskSchema);
export default Task;