function normalizeValue(value) {
  return String(value ?? "").trim().toLowerCase();
}

export function searchVehicles(vehicles, search, filters) {
  const hasActiveSearch = search.trim() !== "";

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
    if (["available", "auctionGrade", "newArrival"].includes(key)) {
      return Boolean(value);
    }

    return value !== "All" && value !== "";
  });

  if (!hasActiveSearch && !hasActiveFilters) {
    return [];
  }

  let results = [...vehicles];

  // ---------------- TEXT SEARCH ----------------

  if (hasActiveSearch) {
    const keyword = normalizeValue(search);

    results = results.filter((v) => {
      const searchable = [
        v.stockId,
        v.variant?.model?.make?.name,
        v.variant?.model?.name,
        v.variant?.name,
        v.bodyType,
        v.chassisNumber,
        v.fuelType,
        v.transmission,
        v.driveType,
        v.engineCC,
        v.year,
        v.mileage,
        v.exteriorColor,
        v.auctionGrade,
        v.status,
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(keyword);
    });
  }

  // ---------------- COMPANY ----------------

  if (filters.company !== "All") {
    results = results.filter(
      (v) =>
        normalizeValue(v.variant?.model?.make?.name) ===
        normalizeValue(filters.company)
    );
  }

  // ---------------- CATEGORY ----------------

  if (filters.category !== "All") {
    results = results.filter(
      (v) =>
        normalizeValue(v.bodyType) ===
        normalizeValue(filters.category)
    );
  }

  // ---------------- FUEL ----------------

  if (filters.fuel !== "All") {
    results = results.filter(
      (v) =>
        normalizeValue(v.fuelType) ===
        normalizeValue(filters.fuel)
    );
  }

  // ---------------- TRANSMISSION ----------------

  if (filters.transmission !== "All") {
    results = results.filter(
      (v) =>
        normalizeValue(v.transmission) ===
        normalizeValue(filters.transmission)
    );
  }

  // ---------------- DRIVE ----------------

  if (filters.drive !== "All") {
    results = results.filter(
      (v) =>
        normalizeValue(v.driveType) ===
        normalizeValue(filters.drive)
    );
  }

  // ---------------- YEAR ----------------

  if (filters.year !== "All") {
    results = results.filter(
      (v) => String(v.year) === String(filters.year)
    );
  }

  // ---------------- ENGINE CC ----------------

  if (filters.engineCC !== "All") {
    results = results.filter(
      (v) => String(v.engineCC) === String(filters.engineCC)
    );
  }

  // ---------------- COLOR ----------------

  if (filters.color !== "") {
    results = results.filter(
      (v) =>
        normalizeValue(v.exteriorColor) ===
        normalizeValue(filters.color)
    );
  }

  return results;
}