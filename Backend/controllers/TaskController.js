const Task = require('../models/Task_model');

//Create Task
const createTask = async (req,res)=>{
    try{
        const {tittle, description, priority, completed, dueDate} = req.body;

        if(!tittle || !tittle.trim()){
            return res.status(400).json({
                message:"Tittle is required"
            });
        }

        const task = new Task({
            tittle,
            description,
            priority,
            dueDate: dueDate ? new Date(dueDate) : null,
            completed: completed || false
        })

        const savedTask = await task.save();

        res.status(201).json({
            message: "Task created successfully",
            task: savedTask
        });

    }catch(error){
        console.error('Error creating task:', error.message);
        res.status(500).json({
            message: "Internal server error"
        });

    }
}


//Get All Tasks

const getAllTasks = async (req,res)=>{
    try{
        const tasks = await Task.find().sort({ createdAt: -1 });

        res.status(200).json({
            count: tasks.length,
            tasks
        });

    }catch(error){
        console.error('Error fetching tasks:', error.message);
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

//Get Single Task
const getTaskById = async(req,res)=>{

    try{

        const taskId = req.params.id;
        const task = await Task.findById(taskId);

        if(!task){
            return res.status(404).json({
                message:"Task not found"
            })
        }

        res.status(200).json(task);
    }catch(error){
        console.error('Error fetching task:',error.message);
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

//Update Task
const updateTask = async(req,res)=>{
    try{
        const taskId = req.params.id;
        const {tittle,description,priority,completed,dueDate}=req.body;

        const updatedTask = await Task.findByIdAndUpdate(taskId,{
            tittle,
            description,
            priority,
            completed,
            dueDate: dueDate ? new Date(dueDate) : null
        }, { new: true,
            runValidators: true
        });

        if(!updatedTask){
            return res.status(404).json({
                message:"Task not found"
            })
        }

        res.status(200).json(updatedTask);
    }catch(error){
        console.error('Error updating task:',error.message);
        res.status(500).json({
            message:"Internal Server Error in Update Task"
        })
    }
}

//Delete Task 
const deleteTask = async(req,res)=>{
    try{
        const taskId = req.params.id;

        const deleteTask = await Task.findByIdAndDelete(taskId);

        if(!deleteTask){
            return res.status(404).json({
                message:"Task not found"
            })
        }

        res.status(200).json({
            message:"Task deleted successfully"
        });
    }catch(error){
        console.error('Error deleting task:', error.message);
        res.status(500).json({
            message:"Internal Server Error in Delete Task"
        })
    }
}

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};