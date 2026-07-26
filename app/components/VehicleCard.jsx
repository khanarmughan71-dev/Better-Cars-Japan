"use client";

import { ArrowRight, CarFront, Calendar, Fuel, Gauge } from "lucide-react";

export default function VehicleCard({ vehicle, selected, onClick }) {
  const make = vehicle.variant?.model?.make?.name ?? "";
  const model = vehicle.variant?.model?.name ?? "";
  const variant = vehicle.variant?.name ?? "";

  const isAvailable = vehicle.status !== "Sold";

  return (
    <button
      onClick={onClick}
      className={`
        group
        w-full
        rounded-2xl
        border
        text-left
        transition-all
        duration-200
        ${
          selected
            ? "border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/20"
            : "border-slate-700 bg-slate-950 hover:border-emerald-500 hover:bg-slate-900"
        }
      `}
    >
      <div className="p-5">
        {/* Header */}

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`
                flex h-14 w-14 items-center justify-center rounded-2xl
                ${
                  selected
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-800 text-emerald-400"
                }
              `}
            >
              <CarFront size={28} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                {make} {model}
              </h3>

              <p className="text-sm text-emerald-400">{variant}</p>

              <p className="mt-1 text-xs text-slate-400">
                Stock: {vehicle.stockId}
              </p>
            </div>
          </div>

          <ArrowRight
            size={18}
            className={`
              transition
              ${
                selected
                  ? "text-emerald-400"
                  : "text-slate-600 group-hover:text-emerald-400"
              }
            `}
          />
        </div>

        {/* Quick Specs */}

        <div className="mt-5 grid grid-cols-3 gap-3">
          <Spec icon={<Calendar size={15} />} value={vehicle.year} />

          <Spec icon={<Fuel size={15} />} value={vehicle.fuelType} />

          <Spec icon={<Gauge size={15} />} value={`${vehicle.engineCC} CC`} />
        </div>

        {/* Footer */}

        <div className="mt-5 flex items-center justify-between border-t border-slate-700 pt-4">
          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
            {vehicle.transmission}
          </span>

          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
            {vehicle.exteriorColor}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              isAvailable
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {vehicle.status}
          </span>
        </div>
      </div>
    </button>
  );
}

function Spec({ icon, value }) {
  return (
    <div className="rounded-xl bg-slate-900 p-3 text-center">
      <div className="mb-2 flex justify-center text-slate-400">{icon}</div>

      <p className="text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
