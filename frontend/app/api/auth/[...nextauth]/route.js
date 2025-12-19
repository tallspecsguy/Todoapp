// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";

// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// async function authenticateUser(email,password){
//     try{
//         const response = await fetch(`${API_URL}/users/login`,{
//             method:"POST",
//             headers:{ "Content-Type": "application/json" },
//             body: JSON.stringify({ email, password }),
//         })

//         const data = await response.json();

//         if(!response.ok){
//             return null;
//         }

//         return data;
//     }catch(err){
//         console.error("Authentication error:", err);
//         return null;
//     }
// }

// export const authOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" }
//       },
//       async authorize(credentials) {
//         if (!credentials?.email || !credentials?.password) {
//           return null
//         }

//         const authResult = await authenticateUser(
//           credentials.email, 
//           credentials.password
//         )

//         if (!authResult) return null

//         return {
//           id: authResult.user.id,
//           name: authResult.user.name,
//           email: authResult.user.email,
//           role: authResult.user.role,
//           accessToken: authResult.accessToken,
//           refreshToken: authResult.refreshToken,
//           accessTokenExpires: Date.now() + (authResult.expiresIn * 1000),
//         }
//       }
//     })
//   ],

//   session: {
//     strategy: "jwt",
//     maxAge: 30 * 24 * 60 * 60, // 30 days
//   },

//   secret: process.env.NEXTAUTH_SECRET,
// }


const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export default async function api(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  let data = null;
  try {
    data = await res.json();
  } catch {}

  return {
    ok: res.ok,
    status: res.status,
    data
  };
}
