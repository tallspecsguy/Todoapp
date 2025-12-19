import {User} from "../model/user.model.js";
import jwt from "jsonwebtoken";

const registerUser = async(req,res)=>{
    try{
        const {username,email,password} = req.body;

        if(!username || !email || !password){
            return res.status(400).json({message: "All fields required"});
        }

        const existing  = await User.findOne({email:email});

        if(existing){
            return res.status(409).json({message: "User already exists!"});
        }

        const user = await User.create({
            username,
            email:email.toLowerCase(),
            password,
            loggedIn:false
        });

        if(!user){
            return res.status(500).json({message: "Unable to create the user!"});
        }

        req.login(user,(err)=>{
            if(err) return next(err);
            res.status(201).json({
                message:"Registration successful",
                user: {user: user._id,email:user.email,username:user.username}
            })
        })
    }catch(err){
        console.error("registerUser error:", err);
        res.status(500).json({message: "Internal error",
            error:err.message
        })
    }
}


const loginUser = async(req,res)=>{
    try{
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(400).json({message: "All fields are required"});
        }

        const user = await User.findOne({email:email.toLowerCase()});

        if(!user){
            return res.status(404).json({message: "User not found"})
        }

        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            return res.status(400).json({message: "Invalid Credentials"});
        }

        const token = jwt.sign(
            { userId: user._id, username: user.username, email:user.email },
            process.env.JWT_TOKEN,
            { expiresIn: "15m" }
        );

        
        return res.status(200).json({
            message:"User logged in successfully",
            token,
            user:{
                userid:user._id,
                email: user.email,
                username:user.username
            }
        })
    }catch(err){
        console.error("loginUser error:", err);
        res.status(500).json({message: "Internal error",
            error:err.message
        })
    }
}


const logoutUser = async(req,res)=>{
    try{
        const userId = req.user?.userId || req.userId;

        if(!userId){
            return res.status(400).json({message: "UserId required"})
        }

        const user = await User.findOne({_id:userId});

        if(!user){
            return res.status(404).json({message: "User not found"});
        }

        return res.status(200).json({
            message:"User logged out successfully",
            email:user.email
        })
    }catch(err){
        console.error("logoutUser error:", err);
        res.status(500).json({message: "Internal error",
            error:err.message
        })
    }
}

export {registerUser,loginUser,logoutUser}