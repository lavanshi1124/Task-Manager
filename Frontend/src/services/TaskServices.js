import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
})

//Get All Tasks
export const getTasks = async ()=>{
    const response = await API.get("/tasks")
    return response.data;
}

//Create Tasks
export const createTask = async(taskData)=>{
    const response = await API.post("/tasks",taskData)
    return response.data
}

//Get Single Task BY Id
export const getTaskById = async(id)=>{
    const response = await API.get(`/tasks/${id}`);
    return response.data;
    
}

//Update Task  
export const updateTask = async(id,taskData)=>{
    const response = await API.put(`/tasks/${id}`,taskData);
    return response.data;
}

//Delete Task
export const deleteTask = async(id)=>{
    const response = await API.delete(`/tasks/${id}`);
    return response.data;
}

export default API;