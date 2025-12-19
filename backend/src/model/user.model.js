import mongoose,{Schema} from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema({
    username:{
        type:String,
        trim:true,
        minlength:5,
        maxlength:30,
        required:true,
        unique:true
    },
    email:{
        type:String,
        trim:true,
        required:true,
        unique:true
    },
    password:{
        type:String,
        minlength:8,
        maxlength:50,
        required:true,
        trim:true
    }
},{
    timestamps: true
})

userSchema.pre('save',async function(next){
    if(!this.isModified("password")){return;}
    this.password = await bcrypt.hash(this.password,10);
})

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password,this.password);
}


export const User = mongoose.model("User",userSchema);