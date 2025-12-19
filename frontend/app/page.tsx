
export default function Home() {

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="text-white">
        <h1>Welcome to TO-DO app</h1>
        <div>
          <div>
            <button><a href="/login">Login</a></button>
          </div>
          <div>
            <button><a href="/register">Sign Up</a></button>
          </div>
        </div>
      </div>
    </div>
  );
}
