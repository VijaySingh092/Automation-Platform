import express from "express";
import protect from "../middleware/protect.js";
import { createAgent, deleteAgent, getAgentById, getAllAgent } from "../controllers/agent.controller.js";

const agentRouter = express.Router()  // creates a new Express Router object (instance) and stores its reference in the variable authRouter

authRouter.post("/create",protect,createAgent)
authRouter.get("/all",protect,getAllAgent)
authRouter.get("/:id",protect,getAgentById)
authRouter.delete("/:id",protect, deleteAgent)

export default agentRouter