import { Router } from "express";
import { loginUser, logoutUser, registerUser } from "../controller/user.controller.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import passport from "../config/passport.js";

const router = Router();

router.post('/login',
    passport.authenticate('local',{failureRedirect: '/login'}),
    (req,res)=>{
        res.json({
            message:"Log in successful",
            user:{
                id:req.user._id,
                email:req.user.email
            }
        })
    }

)
router.post('/register',registerUser)
router.post('/logout',verifyToken,logoutUser)

export default router;