import {Task} from "../model/task.model.js";

//Create Task
const createTask = async(req,res)=>{
    try{
        const {taskName,taskDescription,dueDate} = req.body;
        const userId = req.user?.userId;
        const username = req.user?.username;
        console.log(req.user);
        if(!taskName || !taskDescription || !dueDate ||!username){
            return res.status(400).json({message: "All fields required!"})
        }

        const task = await Task.create({
            taskName:taskName,
            taskDescription:taskDescription,
            dueDate:dueDate,
            author:username,
            userId:userId
        })

        if(!task){
            return res.status(400).json({message: "Failed creating the task."})
        }

        return res.status(200).json({
            message: "Task created successfully!",
            task:task
        });

    }catch(err){
        console.log("Error in creating task: ",err);
        res.status(500).json({message:"Internal error",
            error:err
        })
    }
}


//Show Tasks
const showTasks = async(req,res)=>{
    try{
        const username = req.user?.username;
        console.log("Request: ",req.user)
        if(!username){
            res.status(400).json({message: "All fields required!"})
        }

        const allTasks = await Task.find({
            author:username
        });

        if(!allTasks){
            res.status(404).json({message: "No tasks found for the user!"})
        }

        res.status(200).json({
            message:"Tasks found!",
            allTasks:allTasks
        })

    }catch(err){
        res.status(500).json({message:"Internal error",
            error:err
        })
    }
}

//Update Task
const updateTask = async(req,res)=>{
    try{
        if(Object.keys(req.body).length==0){
            return res.status(400).json({
                message:"No values found to update!"
            })
        }
        //req.params.id => this should be the task id you are updating.
        const updatedTask = await Task.findByIdAndUpdate(req.params.id,req.body,{new:true});

        if(!updatedTask){
            return res.status(400).json({
                message:"Failed updating the task!"
            })
        }

        return res.status(200).json({
            message:"Task updated successfully",
            updatedTask
        })
    }catch(err){
        res.status(500).json({message:"Internal error",
            error:err.message
        })
    }
}

//Delete Task
const deleteTask = async(req,res)=>{
    try{
        const username = req.user.username;
        const taskid = req.params.id;

        if(!username){
            res.status(400).json({message: "You cannot delete this task!"})
        }


        const dTask = await Task.findByIdAndDelete(taskid);

        if(!dTask){
            res.status(404).json({message: "Task not found"})
        }

        res.status(200).json({
            message:"Task deleted successfully",
            dTask
        })
    }catch(err){
        res.status(500).json({message:"Internal error",
            error:err.message
        })
    }
}

//mark the task as done
const markAsDone = async(req,res)=>{
    try{
        const taskid = req.params.id;
        if(!taskid){
            return res.status(400).json({message:"Task ID required."})
        }

        const updatedTask = await Task.findByIdAndUpdate(
            taskid,
            {status: true},
            {new:true}
        );

        if(!updatedTask){
            return res.status(404).json({message:"Failed marking the task done",
                updatedTask
            })
        }

        return res.status(200).json({
            message:"Task marked as done successfully",
            updatedTask
        })

    }catch(err){
        res.status(500).json({message:"Internal error",
            error:err.message
        })
    }
}


export {createTask,showTasks,updateTask,deleteTask,markAsDone};

