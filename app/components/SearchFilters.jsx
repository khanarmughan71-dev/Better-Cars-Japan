"use client";

import {
  Building2,
  CarFront,
  Fuel,
  Cog,
  Compass,
  CalendarDays,
  RotateCcw,
} from "lucide-react";

import ColorPicker from "./ColorPicker";
import FilterChip from "./FilterChip";

export default function SearchFilters({
  vehicles,
  filters,
  setFilters,
  onFindCars,
}) {
  // ===============================
  // Dynamic Filter Options
  // ===============================

  const companies = [
    "All",
    ...new Set(
      vehicles.map((v) => v.variant?.model?.make?.name).filter(Boolean),
    ),
  ].sort();

  const categories = [
    "All",
    ...new Set(vehicles.map((v) => v.bodyType).filter(Boolean)),
  ].sort();

  const fuels = [
    "All",
    ...new Set(vehicles.map((v) => v.fuelType).filter(Boolean)),
  ].sort();

  const transmissions = [
    "All",
    ...new Set(vehicles.map((v) => v.transmission).filter(Boolean)),
  ].sort();

  const drives = [
    "All",
    ...new Set(vehicles.map((v) => v.driveType).filter(Boolean)),
  ].sort();

  const years = [
    "All",
    ...new Set(vehicles.map((v) => String(v.year)).filter(Boolean)),
  ].sort((a, b) => {
    if (a === "All") return -1;
    if (b === "All") return 1;
    return Number(b) - Number(a);
  });

  const engineCCs = [
    "All",
    ...new Set(vehicles.map((v) => String(v.engineCC)).filter(Boolean)),
  ].sort((a, b) => {
    if (a === "All") return -1;
    if (b === "All") return 1;
    return Number(a) - Number(b);
  });

  const mileages = [
    "All",
    "0 - 20,000",
    "20,001 - 50,000",
    "50,001 - 80,000",
    "80,001 - 100,000",
    "100,001+",
  ];

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      company: "All",
      category: "All",
      fuel: "All",
      transmission: "All",
      drive: "All",
      year: "All",
      engineCC: "All",
      mileage: "All",
      color: "",
      available: false,
      auctionGrade: false,
      newArrival: false,
    });
  };

  return (
    <section className="rounded-3xl border border-slate-700 bg-slate-900 shadow-xl">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-slate-700 px-6 py-5">
        <div>
          <h2 className="text-xl font-bold text-white">Search Filters</h2>

          <p className="mt-1 text-sm text-slate-400">
            Filter vehicles by specifications.
          </p>
        </div>

        <button
          onClick={resetFilters}
          className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium transition hover:bg-red-700"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      <div className="space-y-8 p-6">
        {/* Dropdown Filters */}

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <SelectField
            icon={<Building2 size={18} />}
            label="Company"
            value={filters.company}
            options={companies}
            onChange={(value) => updateFilter("company", value)}
          />

          <SelectField
            icon={<CarFront size={18} />}
            label="Category"
            value={filters.category}
            options={categories}
            onChange={(value) => updateFilter("category", value)}
          />

          <SelectField
            icon={<Fuel size={18} />}
            label="Fuel"
            value={filters.fuel}
            options={fuels}
            onChange={(value) => updateFilter("fuel", value)}
          />

          <SelectField
            icon={<Cog size={18} />}
            label="Transmission"
            value={filters.transmission}
            options={transmissions}
            onChange={(value) => updateFilter("transmission", value)}
          />

          <SelectField
            icon={<Compass size={18} />}
            label="Drive"
            value={filters.drive}
            options={drives}
            onChange={(value) => updateFilter("drive", value)}
          />

          <SelectField
            icon={<CalendarDays size={18} />}
            label="Year"
            value={filters.year}
            options={years}
            onChange={(value) => updateFilter("year", value)}
          />

          <SelectField
            icon={<Cog size={18} />}
            label="Engine CC"
            value={filters.engineCC}
            options={engineCCs}
            onChange={(value) => updateFilter("engineCC", value)}
          />

          <SelectField
            icon={<CarFront size={18} />}
            label="Mileage"
            value={filters.mileage}
            options={mileages}
            onChange={(value) => updateFilter("mileage", value)}
          />
        </div>

        {/* Active Filters */}

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-white">Active Filters</h3>

            <button
              onClick={onFindCars}
              className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Find Cars
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <FilterChip
              label="Company"
              value={filters.company}
              onRemove={() => updateFilter("company", "All")}
            />

            <FilterChip
              label="Category"
              value={filters.category}
              onRemove={() => updateFilter("category", "All")}
            />

            <FilterChip
              label="Fuel"
              value={filters.fuel}
              onRemove={() => updateFilter("fuel", "All")}
            />

            <FilterChip
              label="Transmission"
              value={filters.transmission}
              onRemove={() => updateFilter("transmission", "All")}
            />

            <FilterChip
              label="Drive"
              value={filters.drive}
              onRemove={() => updateFilter("drive", "All")}
            />

            <FilterChip
              label="Year"
              value={filters.year}
              onRemove={() => updateFilter("year", "All")}
            />

            <FilterChip
              label="Engine CC"
              value={filters.engineCC}
              onRemove={() => updateFilter("engineCC", "All")}
            />

            <FilterChip
              label="Mileage"
              value={filters.mileage}
              onRemove={() => updateFilter("mileage", "All")}
            />

            <FilterChip
              label="Color"
              value={filters.color}
              onRemove={() => updateFilter("color", "")}
            />
          </div>
        </div>

        {/* Color Picker */}

        <div>
          <h3 className="mb-3 font-semibold text-white">Vehicle Color</h3>

          <ColorPicker
            selected={filters.color}
            onSelect={(color) => updateFilter("color", color)}
          />
        </div>

        {/* Checkboxes */}

        <div className="grid gap-4 md:grid-cols-3">
          <Checkbox
            label="Available Only"
            checked={filters.available}
            onChange={(value) => updateFilter("available", value)}
          />

          <Checkbox
            label="Auction Grade 4+"
            checked={filters.auctionGrade}
            onChange={(value) => updateFilter("auctionGrade", value)}
          />

          <Checkbox
            label="New Arrival"
            checked={filters.newArrival}
            onChange={(value) => updateFilter("newArrival", value)}
          />
        </div>
      </div>
    </section>
  );
}

function SelectField({ icon, label, value, options, onChange }) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
        {icon}
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          rounded-xl
          border
          border-slate-700
          bg-slate-950
          px-4
          py-3
          text-white
          outline-none
          transition
          focus:border-emerald-500
        "
      >
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label
      className="
        flex
        cursor-pointer
        items-center
        gap-3
        rounded-2xl
        border
        border-slate-700
        bg-slate-950
        px-4
        py-4
        transition
        hover:border-emerald-500
      "
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 accent-emerald-500"
      />

      <span className="font-medium text-white">{label}</span>
    </label>
  );
}
