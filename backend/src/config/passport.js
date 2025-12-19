import passport from "passport";
import LocalStrategy from "passport-local";
import bcrypt from "bcrypt";
import {User} from "../model/user.model.js";

passport.use(
    new LocalStrategy(
        {usernameField:'email'},
        async (email,password,done)=>{
            try{
                const user = await User.findOne({email});

                if(!user){
                    return done(null,false,{message: "User not found"});
                }

                const match = await bcrypt.compare(password,user.password);

                if(!match){
                    return done(null,false,{message: "Wrong password"});
                }

                return done(null,user);
            }catch(err){
                return done(err);
            }
        }
    )
);

passport.serializeUser((user,done)=>{
    done(null,user.id);
})

passport.deserializeUser(async(id,done)=>{
    try{
        const user = await User.findById(id);
        done(null,user);
    }catch(err){
        done(err);
    }
})


export default passport;