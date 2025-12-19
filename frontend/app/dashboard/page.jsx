"use client"

import { useState } from "react";
import {useRouter} from "next/navigation";
import { useEffect } from "react";
import api from "../lib/api.js";

export default function Dashboard(){
  const [tasks,setTasks] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
  const router = useRouter();

  useEffect(()=>{
    let mounted = true
    const load = async ()=>{
      setLoading(true);
      setError(null);

      try{
        const {ok,data,status} = await api("/task/showTasks",
          {method: "GET"}
        );

        if(status===401){
          router.push("/login");
          return;
        }
        const items = Array.isArray(data.allTasks) ? data.allTasks : data.allTasks || [];
        console.log(data.allTasks,items);
        if (mounted) setTasks(items);
      }catch(err){
        console.error("Failed loading tasks:", err);
        if (mounted) setError(err.message || "Failed to load tasks");
      }finally{
        if(mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  },[])


  const markAsDone = async (taskId)=>{
    setError(null);
    const prev = [...tasks];
    try{
      const {ok,data} = await api(`/task/markasdone/${taskId}`,{
        method:"PATCH"
      })
      if (!ok) {
        throw new Error(data?.message || "Failed to mark task done");
      }

      if (ok) {
        setTasks(prev =>
          prev.map(task =>
          task._id === taskId
            ? { ...task, status: true }
            : task
          )
        );
      }
      console.log("Mark as done: ",tasks);
    }catch(err){
      console.error("Mark done error:", err);
      setError(err.message || "Failed to mark task done");
      setTasks(prev);
    }
  }

  if (loading) return <div style={{ padding: 20 }}>Loading tasks…</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>Error: {error}</div>;

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ margin: 0 }}>Tasks Dashboard</h1>
        <div>
          <button
            onClick={() => router.push("/createTask")}
            style={{ marginRight: 10, padding: "8px 12px", cursor: "pointer" }}
          >
            Create Task
          </button>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              router.push("/login");
            }}
            style={{ padding: "8px 12px", cursor: "pointer" }}
          >
            Logout
          </button>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div>No tasks found. Click Create Task to add one.</div>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map(task => (
            <li key={task._id} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 14px",
              marginBottom: 10,
              borderRadius: 8,
              color: task.status ? "black" : "white",
              background: task.status ? "white" : "black",
              border: "1px solid #ddd"
            }}>
              <div>
                <div style={{ fontWeight: 600 }}>{task.taskName}</div>
                <div style={{ color: "#000000ff" }}>{task.taskDescription}</div>
                <div style={{ fontSize: 12, color: "#000000ff", marginTop: 6 }}>
                  Due: {task.dueDate ? new Date(task.dueDate).toLocaleString() : "—"}
                  {task.authorName ? ` • Author: ${task.authorName}` : (task.author && ` • AuthorId: ${task.author}`)}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                {task.status ? (
                  <span style={{ padding: "6px 10px",color: "white", background: "#006700ff", borderRadius: 6 }}>Done</span>
                ) : (
                  <button
                    onClick={() => markAsDone(task._id)}
                    style={{ padding: "8px 12px", cursor: "pointer" }}
                  >
                    Mark Done
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}