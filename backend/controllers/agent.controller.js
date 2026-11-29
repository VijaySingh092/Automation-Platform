import Agent from "../models/agent.model.js"

// create agent controller
export const createAgent = async (req,res)=>{
    try{
        const {name, knowledgeBase,instructions, tools}=req.body
        if(!name || !knowledgeBase || !instructions || !tools){
            return res.status(400).json({message:"send all details"})
        }
        const userId = req.user?._id
        const agent = await Agent.create({
            name, knowledgeBase, instructions, tools, userId
        })
        return res.status(201).json(agent)
    }catch(error){
         return res.status(400).json({message:`create agent error ${error}`})
    }
}

// get all agents
export const getAllAgent = async (req,res)=>{
    try{
        const userId = req.user?._id
        const agents = await Agent.find({
            userId
        })
        return res.status(200).json(agents)
    }catch(error){
         return res.status(400).json({message:`get all agents error ${error}`})
    }
}


// get single agent
export const getAgentById = async (req,res)=>{
    try{
        const agentId = req.params.id
        // const agent = await Agent.findById(
        //     agentId
        // )
        const agent = await Agent.findOne({
        _id: agentId,
        userId: req.user._id
        })
        return res.status(200).json(agent)
    }catch(error){
         return res.status(400).json({message:`get agent by id error ${error}`})
    }
}


// delete agent
export const deleteAgent = async (req,res)=>{
    try{
        const agentId = req.params.id
        //  const agent = await Agent.findByIdAndDelete(
        //     agentId
        // )

        const agent = await Agent.findOneAndDelete({
            _id: agentId,
            userId: req.user._id}
        )

        if (!agent) {
        return res.status(404).json({
        message: "Agent not found"
            })
        }

        return res.status(200).json(agent)

        
    }catch(error){
         return res.status(400).json({message:`delete agent error ${error}`})
    }
}