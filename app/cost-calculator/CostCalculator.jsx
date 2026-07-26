"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calculator,
  CarFront,
  Box,
  Truck,
  RotateCcw,
  Printer,
  Save,
  Search,
  Sparkles,
} from "lucide-react";

export default function CostCalculatorPage() {
  const searchParams = useSearchParams();
  const [vehicles, setVehicles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [vehiclePrice, setVehiclePrice] = useState("");
  const [serviceCharge, setServiceCharge] = useState("");
  const [inspectionFee, setInspectionFee] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");

  useEffect(() => {
    async function loadVehicles() {
      try {
        const response = await fetch("/api/vehicles");

        if (!response.ok) {
          throw new Error("Failed to load vehicles");
        }

        const data = await response.json();
        const items = data.vehicles || [];
        setVehicles(items);

        const stock = searchParams.get("stock");
        if (stock) {
          const match = items.find((vehicle) => String(vehicle.stockId) === stock);
          if (match) {
            setSelectedVehicle(match);
          }
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    loadVehicles();
  }, [searchParams]);

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return vehicles.slice(0, 6);
    }

    return vehicles.filter((vehicle) => {
      const haystack = [
        vehicle.stockId,
        vehicle.variant?.model?.make?.name,
        vehicle.variant?.model?.name,
        vehicle.variant?.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [searchQuery, vehicles]);

  const inputValues = [vehiclePrice, serviceCharge, inspectionFee, length, width, height];
  const hasInputs = inputValues.some((value) => String(value).trim() !== "");

  const num = (value) => {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const cbm = useMemo(() => num(length) * num(width) * num(height), [length, width, height]);
  const freight = useMemo(() => cbm * 120, [cbm]);
  const fob = useMemo(() => num(vehiclePrice) + num(serviceCharge) + num(inspectionFee), [vehiclePrice, serviceCharge, inspectionFee]);
  const grandTotal = useMemo(() => fob + freight, [fob, freight]);

  const money = (value) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  const displayMoney = (value) => (hasInputs ? money(value) : "—");
  const displayNumber = (value) => (hasInputs ? value.toFixed(2) : "—");

  const resetCalculator = () => {
    setVehiclePrice("");
    setServiceCharge("");
    setInspectionFee("");
    setLength("");
    setWidth("");
    setHeight("");
  };

  const handleDownloadSlip = () => {
    if (typeof window === "undefined") return;

    const vehicleName = selectedVehicle
      ? `${selectedVehicle.variant?.model?.make?.name || ""} ${selectedVehicle.variant?.model?.name || ""}`.trim()
      : "Selected vehicle";

    const slipContent = [
      "BETTER CARS JAPAN - COST SLIP",
      `Generated: ${new Date().toLocaleString()}`,
      "",
      `Vehicle: ${vehicleName}`,
      `Stock ID: ${selectedVehicle?.stockId || "-"}`,
      `Year: ${selectedVehicle?.year || "-"}`,
      `Fuel: ${selectedVehicle?.fuelType || "-"}`,
      `Mileage: ${selectedVehicle?.mileage ? Number(selectedVehicle.mileage).toLocaleString() : "-"}`,
      "",
      `Vehicle Price: ${hasInputs ? money(num(vehiclePrice)) : "Not entered"}`,
      `Service Charge: ${hasInputs ? money(num(serviceCharge)) : "Not entered"}`,
      `Inspection Fee: ${hasInputs ? money(num(inspectionFee)) : "Not entered"}`,
      `CBM: ${hasInputs ? `${cbm.toFixed(2)} m³` : "Not entered"}`,
      `Freight: ${hasInputs ? money(freight) : "Not entered"}`,
      `FOB Total: ${hasInputs ? money(fob) : "Not entered"}`,
      `Grand Total: ${hasInputs ? money(grandTotal) : "Not entered"}`,
    ].join("\n");

    const blob = new Blob([slipContent], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedVehicle?.stockId || "cost-slip"}.txt`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[24px] border border-slate-700 bg-slate-900 shadow-2xl">
        <div className="border-b border-slate-700 px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-600 p-3">
                <Calculator className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Cost Calculator</h1>
                <p className="text-sm text-slate-400">Search a vehicle, enter values, and calculate instantly.</p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
              <Sparkles size={16} />
              Live estimate ready
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-5 sm:p-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-700 bg-slate-800/80 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Search size={16} className="text-emerald-400" />
                Find a vehicle
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5">
                <Search size={15} className="text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Stock, make, model or variant"
                  className="w-full bg-transparent text-sm text-white outline-none"
                />
              </div>

              {searchQuery && (
                <div className="mt-3 max-h-36 space-y-2 overflow-auto rounded-xl border border-slate-700 bg-slate-900/70 p-2">
                  {isLoading ? (
                    <p className="text-sm text-slate-400">Loading vehicles...</p>
                  ) : filteredVehicles.length > 0 ? (
                    filteredVehicles.map((vehicle) => (
                      <button
                        key={vehicle.id}
                        type="button"
                        onClick={() => setSelectedVehicle(vehicle)}
                        className={`flex w-full items-start justify-between rounded-lg border px-3 py-2 text-left transition ${
                          selectedVehicle?.id === vehicle.id
                            ? "border-emerald-500 bg-emerald-500/10"
                            : "border-slate-700 bg-slate-950/80 hover:border-slate-500"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {vehicle.variant?.model?.make?.name} {vehicle.variant?.model?.name}
                          </p>
                          <p className="text-xs text-slate-400">{vehicle.variant?.name || "No variant name"}</p>
                        </div>
                        <div className="text-right text-xs text-slate-400">
                          <p>{vehicle.stockId}</p>
                          <p>{vehicle.year}</p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">No vehicles matched your search.</p>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-800/80 p-4">
              <div className="mb-3 flex items-center justify-between gap-2 text-sm font-semibold text-slate-200">
                <div className="flex items-center gap-2">
                  <CarFront size={16} className="text-emerald-400" />
                  Selected vehicle
                </div>
                {selectedVehicle && (
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    {selectedVehicle.stockId}
                  </span>
                )}
              </div>

              {selectedVehicle ? (
                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
                    <h2 className="text-lg font-bold text-white">
                      {selectedVehicle.variant?.model?.make?.name} {selectedVehicle.variant?.model?.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">{selectedVehicle.variant?.name}</p>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <MiniStat label="Year" value={selectedVehicle.year} />
                    <MiniStat label="Engine" value={`${selectedVehicle.engineCC || "-"} cc`} />
                    <MiniStat label="Fuel" value={selectedVehicle.fuelType || "-"} />
                    <MiniStat label="Mileage" value={selectedVehicle.mileage ? `${Number(selectedVehicle.mileage).toLocaleString()} km` : "-"} />
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-700 p-4 text-sm text-slate-400">
                  Search for a vehicle and select it to see the short specs here.
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-800/80 p-4">
              <h3 className="mb-3 text-sm font-semibold text-slate-200">Cost inputs</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <InputBox label="Vehicle Price" value={vehiclePrice} setValue={setVehiclePrice} placeholder="e.g. 2500000" />
                <InputBox label="Service Charge" value={serviceCharge} setValue={setServiceCharge} placeholder="e.g. 1500" />
                <InputBox label="Inspection Fee" value={inspectionFee} setValue={setInspectionFee} placeholder="e.g. 500" />
                <InputBox label="Length (m)" value={length} setValue={setLength} placeholder="e.g. 1.26" />
                <InputBox label="Width (m)" value={width} setValue={setWidth} placeholder="e.g. 2.31" />
                <InputBox label="Height (m)" value={height} setValue={setHeight} placeholder="e.g. 1.67" />
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-800 to-slate-900 p-4">
              <div className="mb-4 flex items-center justify-between gap-2 text-sm font-semibold text-slate-200">
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-emerald-400" />
                  Live estimate
                </div>
                <span className="rounded-full bg-slate-900/70 px-3 py-1 text-xs text-slate-300">Instant</span>
              </div>

              <div className="space-y-3">
                <ResultRow title="CBM" value={displayNumber(cbm)} />
                <ResultRow title="Freight" value={displayMoney(freight)} />
                <ResultRow title="FOB Total" value={displayMoney(fob)} />
                <div className="rounded-xl bg-emerald-600 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-emerald-100">Grand Total</p>
                  <h2 className="mt-2 text-3xl font-bold text-white">{displayMoney(grandTotal)}</h2>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-800/80 p-4">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Box size={16} className="text-emerald-400" />
                Freight formula
              </div>

              <div className="space-y-3 text-sm text-slate-300">
                <div className="rounded-xl bg-slate-900/70 p-3">
                  <p className="text-slate-400">Dimensions</p>
                  <p className="mt-1 font-mono text-emerald-400">
                    {hasInputs ? `${num(length).toFixed(2)} × ${num(width).toFixed(2)} × ${num(height).toFixed(2)}` : "Enter dimensions to calculate"}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-900/70 p-3">
                  <p className="text-slate-400">CBM</p>
                  <p className="mt-1 font-semibold text-white">{hasInputs ? `${cbm.toFixed(2)} m³` : "—"}</p>
                </div>
                <div className="rounded-xl bg-slate-900/70 p-3">
                  <p className="text-slate-400">Freight</p>
                  <p className="mt-1 font-semibold text-white">{hasInputs ? `${cbm.toFixed(2)} × 120 = ${money(freight)}` : "—"}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={resetCalculator}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-3 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <RotateCcw size={16} /> Reset
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Printer size={16} /> Print
              </button>

              <button
                type="button"
                onClick={handleDownloadSlip}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <Save size={16} /> Slip
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputBox({ label, value, setValue, placeholder = "Enter value" }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        {label}
      </label>
      <input
        type="number"
        step="any"
        value={value}
        placeholder={placeholder}
        onChange={(event) => setValue(event.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
      />
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function ResultRow({ title, value }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm">
      <span className="text-slate-400">{title}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}
