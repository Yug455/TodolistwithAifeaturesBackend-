const mongoose = require("mongoose")
const CLUSTER_KEY = process.env.MONGO_DB_CLUSTER_KEY;
const connectDB=async ()=>{
    try{
        await mongoose.connect()
        console.log("db connected")
    }
    catch(err){
        console.log(err.message)
    }
    
}
module.exports=connectDB
