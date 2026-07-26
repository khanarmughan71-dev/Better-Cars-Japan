"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Database,
  Clock3,
  UserCircle2,
  LogOut,
  Calculator,
  Ship,
  FileText,
  Settings,
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [vehicleCount, setVehicleCount] = useState(0);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    router.push("/");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    async function loadVehicleCount() {
      try {
        const response = await fetch("/api/vehicles");

        if (!response.ok) {
          throw new Error("Failed to load vehicle count");
        }

        const data = await response.json();
        setVehicleCount(data.count || 0);
      } catch (error) {
        console.error(error);
      }
    }

    loadVehicleCount();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-700 bg-slate-900/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* LEFT */}

        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-white-40 shadow-sm shadow-black/20">
            <Image
              src="/logo.png"
              alt="Better Cars Japan logo"
              width={60}
              height={60}
              className="h-full w-full rounded-full object-contain"
              priority
              unoptimized
            />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide text-white">
              BETTER CARS JAPAN
            </h1>

            <p className="text-sm text-slate-400">
              Better doesn&apos;t mean Expensive
            </p>
          </div>
        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/cost-calculator")}
            className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
          >
            <Calculator size={18} />
            Cost Calculator
          </button>
          <button
            onClick={() => router.push("/inventory")}
            className="rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3 transition hover:border-emerald-500"
          >
            <div className="flex items-center gap-3">
              <Database size={18} className="text-emerald-400" />

              <div>
                <p className="text-xs text-slate-400">Vehicles</p>

                <p className="font-semibold text-white">{vehicleCount.toLocaleString()}</p>
              </div>
            </div>
          </button>

          <div className="rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3">
            <div className="flex items-center gap-3">
              <Clock3 size={18} className="text-blue-400" />

              <div>
                <p className="text-xs text-slate-400">Status</p>

                <p className="font-semibold text-emerald-400">Online</p>
              </div>
            </div>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 transition hover:border-emerald-500"
            >
              <UserCircle2 size={34} className="text-slate-300" />

              <div className="text-left">
                <p className="text-md font-semibold text-white">
                  {typeof window !== "undefined"
                    ? localStorage.getItem("username") || "Employee"
                    : "Employee"}
                </p>

                <p className="text-xs text-slate-400">Better Cars Japan</p>
              </div>
            </button>

            {open && (
              <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 shadow-2xl">
                <button
                  onClick={() => router.push("/cost-calculator")}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-700"
                >
                  <Calculator size={18} />
                  Calculate Car Price
                </button>

                <button className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-700">
                  <FileText size={18} />
                  Export Documents
                </button>

                <button className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-700">
                  <Settings size={18} />
                  Settings
                </button>

                <div className="border-t border-slate-700" />

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-400 transition hover:bg-slate-700"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
