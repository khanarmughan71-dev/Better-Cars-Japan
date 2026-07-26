"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, User, CarFront } from "lucide-react";
import { login } from "./lib/auth";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    const user = login(username.trim(), password);

    if (!user) {
      setError("Invalid username or password.");
      return;
    }

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("username", user.username);
    localStorage.setItem("role", user.role);

    router.push("/inventory");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-white-600 shadow-lg">
            <Image
              src="/logo.png"
              alt="Better Cars Japan logo"
              width={100}
              height={100}
              className="h-full w-full rounded-full object-contain"
              priority
              unoptimized
            />
          </div>

          <h1 className="text-2xl font-extrabold text-white">BETTER CARS JAPAN</h1>

          <p className="text-slate-400">Better doesn&apos;t mean Expensive</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Username
            </label>

            <div className="flex items-center rounded-xl border border-slate-700 bg-slate-950 px-4">
              <User className="text-slate-400" size={18} />

              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent px-3 py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-slate-700 bg-slate-950 px-4">
              <Lock className="text-slate-400" size={18} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent px-3 py-3 outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleLogin();
                }}
              />

              <button onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            onClick={handleLogin}
            className="w-full rounded-xl bg-emerald-600 py-3 font-semibold transition hover:bg-emerald-700"
          >
            Sign In
          </button>
        </div>
      </div>
    </main>
  );
}
