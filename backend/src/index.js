import app from './app.js';
import dotenv from "dotenv";
import { connectDB } from './config/database.js';

dotenv.config({
    path:"./.env"
})

const startServer = async()=>{
    try{
        await connectDB();

        app.listen(process.env.PORT || 8000, ()=>{
            console.log(`Application started successfully at port ${process.env.PORT}`)
        })
    }catch(err){
        console.log(`Application startup failure, ${err}`);
    }
}

startServer();