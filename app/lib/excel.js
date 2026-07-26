import * as XLSX from "xlsx";

function readValue(row, candidates) {
  for (const key of candidates) {
    if (row[key] !== undefined && row[key] !== null && row[key] !== "") {
      return row[key];
    }
  }

  return "";
}

function normalizeBoolean(value) {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    return normalized === "yes" || normalized === "true" || normalized === "available";
  }

  return Boolean(value);
}

export async function loadVehicles() {
  const response = await fetch("/data/Better_Cars_Japan.xlsx");

  const arrayBuffer = await response.arrayBuffer();

  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const worksheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

  return data.map((row, index) => {
    const company = readValue(row, ["Company", "company"]);
    const model = readValue(row, ["Model", "model", "Name", "name"]);
    const category = readValue(row, ["Category", "category"]);
    const year = readValue(row, ["Year", "year"]);
    const chassis = readValue(row, ["Chassis No", "Chassis", "chassis", "Chassis No."]);
    const engine = readValue(row, ["Engine", "engine"]);
    const engineCC = readValue(row, ["Engine CC", "engineCC", "Engine Capacity", "Engine Capacity (cc)"]);
    const fuel = readValue(row, ["Fuel", "fuel"]);
    const transmission = readValue(row, ["Transmission", "transmission"]);
    const drive = readValue(row, ["Drive", "drive"]);
    const mileage = readValue(row, ["Mileage (km)", "Mileage", "mileage"]);
    const color = readValue(row, ["Color", "color"]);
    const doors = readValue(row, ["Doors", "doors"]);
    const seats = readValue(row, ["Seats", "seats"]);
    const condition = readValue(row, ["Condition", "condition"]);
    const country = readValue(row, ["Country", "country"]);
    const price = readValue(row, ["Price (USD)", "Price", "price"]);
    const available = normalizeBoolean(readValue(row, ["Available", "available"]));
    const grade = readValue(row, ["Grade", "grade"]);
    const auctionScore = readValue(row, ["Auction Score", "auctionScore", "Auction Score (out of 100)"]);
    const notes = readValue(row, ["Notes", "notes"]);

    return {
      id: readValue(row, ["ID", "id"]) || `${company}-${model}-${index}`,
      company,
      name: model,
      category,
      year,
      chassis,
      engine,
      engineCC,
      fuel,
      transmission,
      drive,
      mileage,
      color,
      doors,
      seats,
      condition,
      country,
      price,
      available,
      grade,
      auctionScore,
      notes,
    };
  });
}