"use client"

import { useState } from "react";
import api from "@/app/lib/api"

export default function LoginPage(){
    console.log(process.env.NEXT_PUBLIC_API_URL);
    const [email,setEmail]  = useState("");
    const [password,setPassword] = useState("");

    async function handleLogin(e) {
        e.preventDefault();
        console.log("Login submitted");
        const {ok,data} = await api("/users/login",{
            method:"POST",
            body: JSON.stringify({email,password})
        });

        if(!data){
            console.log(data.message || "login failed");
            return;
        }

        window.location.href = "/dashboard" 


    }

    return (
        <div className="p-6 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">Login</h1>
            <form onSubmit={handleLogin} className="space-y-4">
                <input className="w-full p-2 border" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} />

                <input className="w-full p-2 border"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} />

                <button 
                    type="submit"
                    onClick={() => console.log("BUTTON CLICKED")}
                    className="w-full bg-blue-600 text-white p-2 rounded">
                Login
                </button>
            </form>
        </div>
    );
    
}