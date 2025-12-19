import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from './router/user.router.js';
import taskRouter from './router/task.router.js';
import { verifyToken } from "./middleware/authMiddleware.js";
import session from "express-session";
import passport from "./config/passport.js";
import ensureAuthenticated from "./middleware/ensureAuthenticated.js";

const app = express();

app.use(cors({
    origin:"http://localhost:3001",
    credentials:true
}));

app.use(express.json());

app.use(session({
    secret:"[oadfafd",
    resave:false,
    saveUninitialized:true
}));

app.use(passport.initialize());
app.use(passport.session());



app.use("/api/v1/users",userRouter)
app.use("/api/v1/task",ensureAuthenticated,taskRouter)


export default app;