import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log(`Database connected successfully ${connectionInstance.connection.host}`);
    }catch(err){
        console.log(`Database connection unsuccessful ${err}`)
    }
}

export {connectDB};