import {Router} from "express";
import { createTask, deleteTask, markAsDone, showTasks, updateTask } from "../controller/task.controller.js";

const router = Router();

router.post('/createTask',createTask)
router.get('/showTasks',showTasks)
router.patch('/updateTask/:id',updateTask)
router.delete('/deletetask/:id',deleteTask)
router.patch('/markasdone/:id',markAsDone)


export default router;