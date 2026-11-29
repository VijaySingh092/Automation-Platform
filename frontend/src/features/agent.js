// purpose is to keep agent-related API calls separate from your React components.

import api from "@/api"  // import the Axios instance

export const createAgent = async ({name, knowledgeBase,instructions, tools})=>{
    try{
        const {data} = await api.post("/api/auth/login",{name, knowledgeBase,instructions, tools})  
        console.log(data)
        return data // returns the backend response
    }catch(error){
        console.log(error)
    }
}

export const getAllAgents = async ()=>{
    try{
        const {data} = await api.get("/api/agent/all")
        console.log(data)
        return data   // Returns the backend response
    }catch(error){
        console.log(error)
    }
}


export const getAgentById = async (id)=>{
    try{
        const {data} = await api.get(`/api/agent/${id}`)
        console.log(data)
        return data
    }catch(error){
        console.log(error)
    }
}

export const deleteAgent = async (id)=>{
    try{
        const {data} = await api.delete(`/api/agent/${id}`)
        console.log(data)
        return data
    }catch(error){
        console.log(error)
    }
}