import mongoose,{Schema} from "mongoose";

const taskSchema = new Schema(
    {
        // userId:{
        //     type:mongoose.Schema.Types.ObjectId,
        //     ref:"User",
        //     required:true,
        // },
        author:{
            type:String,
            required:true
        },
        taskName:{
            type:String,
            required:true,
            trim:true,
            minlength:5,
            maxlength:30
        },
        taskDescription:{
            type:String,
            trim:true
        },
        status:{
            type:Boolean,
            default:false,
            required:true
        },
        dueDate:{
            type:Date,
        }
    },
    {
        timestamps: true
    }
)


export const Task = mongoose.model("Task",taskSchema);