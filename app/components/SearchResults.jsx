"use client";

import { Search } from "lucide-react";

import VehicleCard from "./VehicleCard";

export default function SearchResults({
  vehicles,
  selectedVehicle,
  setSelectedVehicle,
  isLoading,
}) {
  const getVehicleKey = (vehicle, index) => {
    return (
      vehicle.id ??
      vehicle.stockId ??
      vehicle.chassisNumber ??
      `vehicle-${index}`
    );
  };

  return (
    <section className="rounded-3xl border border-slate-700 bg-slate-900 shadow-xl">
      {/* Header */}

      <div className="border-b border-slate-700 px-6 py-5">
        <h2 className="text-xl font-bold">Search Results</h2>

        <p className="mt-1 text-sm text-slate-400">
          Matching vehicles will appear here.
        </p>
      </div>

      {/* Results */}

      <div className="h-240 overflow-y-auto p-4">
        {isLoading ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <Search size={60} className="text-slate-600" />

            <h3 className="mt-5 text-xl font-semibold">Loading Vehicles</h3>

            <p className="mt-2 max-w-xs text-slate-400">
              Please wait while your vehicle inventory is being prepared.
            </p>
          </div>
        ) : vehicles.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <Search size={60} className="text-slate-600" />

            <h3 className="mt-5 text-xl font-semibold">No Vehicles Found</h3>

            <p className="mt-2 max-w-xs text-slate-400">
              Try changing your search keyword or filters.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {vehicles.map((vehicle, index) => {
              const vehicleKey = getVehicleKey(vehicle, index);

              return (
                <VehicleCard
                  key={vehicleKey}
                  vehicle={vehicle}
                  selected={selectedVehicle === vehicle}
                  onClick={() => setSelectedVehicle(vehicle)}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
