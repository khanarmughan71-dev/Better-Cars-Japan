"use client";

import { useState, useEffect, useRef } from "react";

import Navbar from "./Navbar";
import SearchBar from "./SearchBar";
import SearchFilters from "./SearchFilters";
import SearchResults from "./SearchResults";
import VehicleDetails from "./VehicleDetails";
import { searchVehicles } from "../lib/search";

export default function VehicleSearch() {
  const [search, setSearch] = useState("");
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [selectionLocked, setSelectionLocked] = useState(false);
  const resultsSectionRef = useRef(null);

  const [filters, setFilters] = useState({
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

  const [appliedFilters, setAppliedFilters] = useState(filters);

  useEffect(() => {
    let isMounted = true;

    async function fetchVehicles() {
      try {
        const response = await fetch("/api/vehicles");

        if (!response.ok) {
          throw new Error("Failed to fetch vehicles.");
        }

        const data = await response.json();

        if (isMounted) {
          setVehicles(data.vehicles || []);
        }
      } catch (error) {
        console.error(error);

        if (isMounted) {
          setVehicles([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchVehicles();

    return () => {
      isMounted = false;
    };
  }, []);

  const hasActiveFilters = Object.values(appliedFilters).some((value) => {
    if (typeof value === "boolean") {
      return value;
    }

    return value !== "All" && value !== "";
  });

  const filteredVehicles = searchVehicles(
    vehicles,
    submittedSearch,
    appliedFilters,
  );

  const handleSearch = () => {
    const nextSearch = search.trim();

    setSubmittedSearch(nextSearch);
    setAppliedFilters(filters);
    setSelectionLocked(false);

    setTimeout(() => {
      resultsSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 120);
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (!submittedSearch.trim() && !hasActiveFilters) {
        setSelectedVehicle(null);
        setSelectionLocked(false);
        return;
      }

      if (selectionLocked) {
        return;
      }

      setSelectedVehicle(filteredVehicles.length > 0 ? filteredVehicles[0] : null);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [
    filteredVehicles,
    submittedSearch,
    appliedFilters,
    hasActiveFilters,
    selectionLocked,
  ]);

  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
    setSelectionLocked(true);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
        {/* Search */}
        <SearchBar
          search={search}
          setSearch={setSearch}
          resultCount={filteredVehicles.length}
          onSearch={handleSearch}
        />

        {/* Filters */}
        <SearchFilters
          vehicles={vehicles}
          filters={filters}
          setFilters={setFilters}
          onFindCars={handleSearch}
        />

        {/* Main Layout */}
        <div
          ref={resultsSectionRef}
          className="grid gap-6 lg:grid-cols-[420px_1fr]"
        >
          <SearchResults
            vehicles={filteredVehicles}
            selectedVehicle={selectedVehicle}
            setSelectedVehicle={handleSelectVehicle}
            isLoading={isLoading}
          />

          <VehicleDetails vehicle={selectedVehicle} />
        </div>
      </div>
    </main>
  );
}
