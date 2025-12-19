import jwt from "jsonwebtoken";

const verifyToken = (req,res,next)=>{
    const token = req.headers['authorization']?.split(' ')[1] || '';

    if(!token){
        res.status(404).json({message: "Access Denied"});
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_TOKEN);
        req.user = decoded;
        req.userId = decoded.userId;
        return next();
        
    }catch(err){
        console.error("verifyToken error:", err);
        res.status(500).json({message: "Invalid token",
            error:err
        });
    }
}

export {verifyToken};