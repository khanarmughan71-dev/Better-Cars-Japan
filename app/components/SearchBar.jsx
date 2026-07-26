"use client";

import { Search, X, CarFront } from "lucide-react";

export default function SearchBar({ search, setSearch, resultCount, onSearch }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      onSearch?.();
    }
  };
  return (
    <section className="rounded-3xl border border-slate-700 bg-slate-900 shadow-xl">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-slate-700 px-6 py-5">
        <div>
          <h2 className="text-2xl font-bold text-white">Vehicle Search</h2>

          <p className="mt-1 text-sm text-slate-400">
            Search by model, chassis, engine, year, transmission, fuel or
            company.
          </p>
        </div>

        <div className="hidden items-center gap-3 rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3 md:flex">
          <CarFront className="text-emerald-400" size={22} />

          <div>
            <p className="text-xs text-slate-400">Results</p>

            <p className="font-semibold text-white">{resultCount}</p>
          </div>
        </div>
      </div>

      {/* Search Box */}

      <div className="p-6">
        <div className="relative">
          <Search
            size={22}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search Toyota, Corolla, NKE165, Hybrid, Automatic..."
            className="
              h-14
              w-full
              rounded-2xl
              border
              border-slate-700
              bg-slate-950
              pl-14
              pr-14
              text-white
              placeholder:text-slate-500
              outline-none
              transition
              focus:border-emerald-500
              focus:ring-2
              focus:ring-emerald-500/20
            "
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X size={18} />
            </button>
          )}

          <button
            onClick={() => onSearch?.()}
            className="absolute right-14 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl bg-emerald-500/90 text-white transition hover:bg-emerald-500"
          >
            <Search size={18} />
          </button>
        </div>

        {/* Search Hint */}

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "Toyota",
            "Corolla",
            "SUV",
            "Hybrid",
            "Automatic",
            "2020",
            "NKE165",
          ].map((item) => (
            <button
              key={item}
              onClick={() => setSearch(item)}
              className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-slate-300 transition hover:border-emerald-500 hover:text-white"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
