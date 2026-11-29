import mongoose from 'mongoose'

const agentSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",  //Tells Mongoose that this ID belongs to the User model. It is used to create a relationship between two MongoDB collections (models). It tells Mongoose which model a particular ObjectId refers to.
        required:true
    },
    name:{
        type:String,
        required:true
    },
    knowledgeBase:{
        type:String,
         required:true
    },
    instructions:{
        type:String,
        required:true
    },
    tools:[
        {
            type:String,
            trim:true
        }
    ],
    isActive:{
        type:Boolean,
        default:true
    }   
},{timestamps:true})

const Agent = mongoose.model("Agent",agentSchema)
export default Agent