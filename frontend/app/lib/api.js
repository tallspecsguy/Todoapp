// const api = async (path, options = {}) => {
//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("token") : null;

//   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
//     ...options,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...(options.headers || {})
//     }
//   });

//   let data;
//   try {
//     data = await res.json();
//   } catch (err) {
//     data = { message: "Invalid JSON response" };
//   }

//   return { ok: res.ok, status: res.status, data };
// };

// export default api;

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