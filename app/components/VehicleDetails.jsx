"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
  Calendar,
  CarFront,
  CheckCircle2,
  ClipboardList,
  Cog,
  Fuel,
  Gauge,
  MapPinned,
  Palette,
  Ruler,
  ShieldCheck,
  Star,
  Calculator,
} from "lucide-react";

function formatCurrencyValue(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(Number(value || 0));
}

function StatCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-950/70 p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm text-slate-400">{title}</p>
          <p className="truncate text-base font-semibold text-white">{value}</p>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="mt-0.5 text-emerald-400">{icon}</div>
      <div className="min-w-0">
        <p className="text-sm text-slate-400">{label}</p>
        <p className="mt-1 break-words text-base font-semibold text-white">
          {value ?? "-"}
        </p>
      </div>
    </div>
  );
}

function PriceRow({ title, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-950/70 px-5 py-4">
      <p className="text-slate-300">{title}</p>
      <p className="font-semibold text-white">{formatCurrencyValue(value)}</p>
    </div>
  );
}

function TotalCard({ title, amount }) {
  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-6">
      <p className="text-sm uppercase tracking-wide text-slate-400">{title}</p>
      <p className="mt-3 text-3xl font-bold text-white">
        {formatCurrencyValue(amount)}
      </p>
    </div>
  );
}

export default function VehicleDetails({ vehicle }) {
  const [showCalculator, setShowCalculator] = useState(false);

  const formatCurrency = (value) => formatCurrencyValue(value);

  const formattedVehiclePrice = useMemo(
    () => formatCurrency(vehicle?.vehiclePrice),
    [vehicle?.vehiclePrice],
  );

  if (!vehicle) {
    return (
      <section className="rounded-3xl border border-slate-700 bg-slate-900 shadow-xl">
        <div className="flex min-h-225 items-center justify-center p-8">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-800">
              <CarFront size={48} className="text-emerald-400" />
            </div>

            <h2 className="text-3xl font-bold text-white">Vehicle Details</h2>

            <p className="mt-4 max-w-md text-slate-400">
              Select a vehicle from the search results to view its complete
              specifications, pricing, auction information and export details.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const make = vehicle.variant?.model?.make?.name ?? "-";
  const model = vehicle.variant?.model?.name ?? "-";
  const variant = vehicle.variant?.name ?? "-";

  const isAvailable = vehicle.status !== "Sold";

  return (
    <>
      <section className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-xl">
        {/* Header */}

        <div className="border-b border-slate-700 bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 p-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
            <div className="flex items-start gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500">
                <CarFront size={42} className="text-white" />
              </div>

              <div>
                <h1 className="text-4xl font-bold text-white">
                  {make} {model}
                </h1>

                <p className="mt-2 text-lg text-emerald-400">{variant}</p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">
                    Stock : {vehicle.stockId}
                  </span>

                  <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">
                    Chassis : {vehicle.chassisNumber}
                  </span>

                  <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">
                    Auction Grade : {vehicle.auctionGrade}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-4">
              <Link
                href={`/cost-calculator?stock=${vehicle.stockId}`}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-lg"
              >
                <Calculator size={18} />
                Open Calculator
              </Link>

              <div className="flex flex-wrap justify-end gap-3">
                <span
                  className={`rounded-full px-5 py-2 text-sm font-semibold ${
                    isAvailable
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {vehicle.status}
                </span>

                <span className="rounded-full bg-sky-500/20 px-5 py-2 text-sm font-semibold text-sky-400">
                  {vehicle.year}
                </span>

                <span className="rounded-full bg-amber-500/20 px-5 py-2 text-sm font-semibold text-amber-400">
                  Grade {vehicle.auctionGrade || "-"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Specification Cards */}

        <div className="grid gap-5 p-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={<Calendar size={22} />}
            title="Year"
            value={vehicle.year}
          />

          <StatCard
            icon={<Fuel size={22} />}
            title="Fuel Type"
            value={vehicle.fuelType}
          />

          <StatCard
            icon={<Cog size={22} />}
            title="Transmission"
            value={vehicle.transmission}
          />

          <StatCard
            icon={<Gauge size={22} />}
            title="Mileage"
            value={`${Number(vehicle.mileage).toLocaleString()} km`}
          />

          <StatCard
            icon={<CarFront size={22} />}
            title="Body Type"
            value={vehicle.bodyType}
          />

          <StatCard
            icon={<MapPinned size={22} />}
            title="Drive Type"
            value={vehicle.driveType}
          />

          <StatCard
            icon={<Palette size={22} />}
            title="Exterior Color"
            value={vehicle.exteriorColor}
          />

          <StatCard
            icon={<Star size={22} />}
            title="Vehicle Price"
            value={formattedVehiclePrice}
          />
        </div>

        {/* ============================
            Complete Vehicle Information
        ============================= */}

        <div className="px-6 pb-6">
          <div className="rounded-2xl border border-slate-700 bg-slate-950">
            <div className="border-b border-slate-700 px-6 py-5">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <ClipboardList className="text-emerald-400" />
                Complete Vehicle Information
              </h2>
            </div>

            <div className="grid gap-10 p-6 lg:grid-cols-2">
              {/* Left Column */}

              <div className="space-y-5">
                <InfoRow icon={<CarFront />} label="Make" value={make} />

                <InfoRow icon={<CarFront />} label="Model" value={model} />

                <InfoRow icon={<CarFront />} label="Variant" value={variant} />

                <InfoRow
                  icon={<Calendar />}
                  label="Manufacturing Year"
                  value={vehicle.year}
                />

                <InfoRow
                  icon={<Calendar />}
                  label="Registration Month"
                  value={vehicle.registrationMonth}
                />

                <InfoRow
                  icon={<ClipboardList />}
                  label="Stock ID"
                  value={vehicle.stockId}
                />

                <InfoRow
                  icon={<ShieldCheck />}
                  label="Status"
                  value={vehicle.status}
                />

                <InfoRow
                  icon={<Gauge />}
                  label="Mileage"
                  value={`${Number(vehicle.mileage).toLocaleString()} km`}
                />

                <InfoRow
                  icon={<Fuel />}
                  label="Fuel Type"
                  value={vehicle.fuelType}
                />

                <InfoRow
                  icon={<Cog />}
                  label="Transmission"
                  value={vehicle.transmission}
                />

                <InfoRow
                  icon={<MapPinned />}
                  label="Drive Type"
                  value={vehicle.driveType}
                />
              </div>

              {/* Right Column */}

              <div className="space-y-5">
                <InfoRow
                  icon={<CarFront />}
                  label="Body Type"
                  value={vehicle.bodyType}
                />

                <InfoRow
                  icon={<Gauge />}
                  label="Engine Capacity"
                  value={`${vehicle.engineCC} CC`}
                />

                <InfoRow
                  icon={<Palette />}
                  label="Exterior Color"
                  value={vehicle.exteriorColor}
                />

                <InfoRow
                  icon={<ShieldCheck />}
                  label="Auction Grade"
                  value={vehicle.auctionGrade}
                />

                <InfoRow
                  icon={<ShieldCheck />}
                  label="Interior Grade"
                  value={vehicle.interiorGrade}
                />

                <InfoRow
                  icon={<ShieldCheck />}
                  label="Exterior Grade"
                  value={vehicle.exteriorGrade}
                />

                <InfoRow
                  icon={<CheckCircle2 />}
                  label="Condition"
                  value={vehicle.condition}
                />

                <InfoRow
                  icon={<MapPinned />}
                  label="Auction House"
                  value={vehicle.auctionHouse}
                />

                <InfoRow
                  icon={<CarFront />}
                  label="Doors"
                  value={vehicle.doors}
                />

                <InfoRow
                  icon={<CarFront />}
                  label="Seats"
                  value={vehicle.seats}
                />

                <InfoRow
                  icon={<ClipboardList />}
                  label="Chassis Number"
                  value={vehicle.chassisNumber}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ============================
            Vehicle Dimensions
        ============================= */}

        <div className="px-6 pb-6">
          <div className="rounded-2xl border border-slate-700 bg-slate-950">
            <div className="border-b border-slate-700 px-6 py-5">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <Ruler className="text-emerald-400" />
                Vehicle Dimensions
              </h2>
            </div>

            <div className="grid gap-5 p-6 md:grid-cols-3">
              <StatCard
                icon={<Ruler size={22} />}
                title="Length"
                value={`${vehicle.length} m`}
              />

              <StatCard
                icon={<Ruler size={22} />}
                title="Width"
                value={`${vehicle.width} m`}
              />

              <StatCard
                icon={<Ruler size={22} />}
                title="Height"
                value={`${vehicle.height} m`}
              />
            </div>
          </div>
        </div>

        {/* ============================
            Dealer Remarks
        ============================= */}

        <div className="px-6 pb-8">
          <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10">
            <div className="border-b border-yellow-500/20 px-6 py-5">
              <h2 className="text-2xl font-bold text-white">Dealer Remarks</h2>
            </div>

            <div className="p-6">
              <p className="leading-8 text-slate-200">
                {vehicle.remarks || "No dealer remarks available."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          COST CALCULATOR MODAL
      ========================================== */}

      {showCalculator &&
        (() => {
          const vehiclePrice = Number(vehicle.vehiclePrice || 0);
          const serviceCharge = Number(vehicle.serviceCharge || 0);
          const inspectionFee = Number(vehicle.inspectionFee || 0);
          const freightCost = Number(vehicle.freightCost || 0);

          const fobPrice = vehiclePrice + serviceCharge + inspectionFee;

          const grandTotal = fobPrice + freightCost;

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6">
              <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
                {/* Header */}

                <div className="flex items-center justify-between border-b border-slate-700 px-8 py-6">
                  <div>
                    <h2 className="text-3xl font-bold text-white">
                      Vehicle Cost Calculator
                    </h2>

                    <p className="mt-2 text-slate-400">
                      Better Cars Japan Cost Breakdown
                    </p>
                  </div>

                  <button
                    onClick={() => setShowCalculator(false)}
                    className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                  >
                    Close
                  </button>
                </div>

                {/* Body */}

                <div className="grid gap-8 p-8 lg:grid-cols-2">
                  {/* Left */}

                  <div className="space-y-5">
                    <PriceRow title="Vehicle Price" value={vehiclePrice} />

                    <PriceRow title="Service Charge" value={serviceCharge} />

                    <PriceRow title="Inspection Fee" value={inspectionFee} />

                    <PriceRow title="Freight Cost" value={freightCost} />
                  </div>

                  {/* Right */}

                  <div className="space-y-6">
                    <TotalCard title="FOB Price" amount={fobPrice} />

                    <TotalCard title="Grand Total" amount={grandTotal} />

                    <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-6">
                      <h3 className="text-xl font-bold text-white">
                        Cost Formula
                      </h3>

                      <div className="mt-5 space-y-3 text-slate-300">
                        <p>Vehicle Price</p>

                        <p>+ Service Charge</p>

                        <p>+ Inspection Fee</p>

                        <hr className="border-slate-700" />

                        <p className="font-semibold text-emerald-400">
                          FOB Price
                        </p>

                        <br />

                        <p>FOB Price</p>

                        <p>+ Freight Cost</p>

                        <hr className="border-slate-700" />

                        <p className="text-2xl font-bold text-emerald-400">
                          Grand Total
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
    </>
  );
}
