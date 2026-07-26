const { PrismaClient } = require("@prisma/client");
const XLSX = require("xlsx");
const path = require("path");

const prisma = new PrismaClient();

const EXCEL_FILE = path.join(
  __dirname,
  "..",
  "imports",
  "Better_Cars_Japan_Inventory.xlsx",
);

// ----------------------------
// Read Excel
// ----------------------------
function readExcel() {
  console.log("=======================================");
  console.log(" Better Cars Japan Importer");
  console.log("=======================================\n");

  console.log("Reading Excel...");

  const workbook = XLSX.readFile(EXCEL_FILE);

  const sheetName = workbook.SheetNames[0];

  const worksheet = workbook.Sheets[sheetName];

  const rows = XLSX.utils.sheet_to_json(worksheet, {
    defval: null,
  });

  console.log(`Rows Found : ${rows.length}\n`);

  return rows;
}

// ----------------------------
// Find or Create Make
// ----------------------------
async function getMake(companyName) {
  let make = await prisma.make.findUnique({
    where: {
      name: companyName,
    },
  });

  if (!make) {
    make = await prisma.make.create({
      data: {
        name: companyName,
      },
    });

    console.log(`Created Make : ${companyName}`);
  }

  return make;
}

// ----------------------------
// Find or Create Model
// ----------------------------
async function getModel(makeId, modelName) {
  let model = await prisma.model.findFirst({
    where: {
      makeId,
      name: modelName,
    },
  });

  if (!model) {
    model = await prisma.model.create({
      data: {
        name: modelName,
        makeId,
      },
    });

    console.log(`   Created Model : ${modelName}`);
  }

  return model;
}

// ----------------------------
// Find or Create Variant
// ----------------------------
async function getVariant(modelId, variantName) {
  let variant = await prisma.variant.findFirst({
    where: {
      modelId,
      name: variantName,
    },
  });

  if (!variant) {
    variant = await prisma.variant.create({
      data: {
        name: variantName,
        modelId,
      },
    });

    console.log(`      Created Variant : ${variantName}`);
  }

  return variant;
}

// ----------------------------
// Import One Vehicle
// ----------------------------
async function importVehicle(row) {
  try {
    // Duplicate Stock ID
    const existingStock = await prisma.vehicle.findUnique({
      where: {
        stockId: String(row["Stock ID"]).trim(),
      },
    });

    if (existingStock) {
      return {
        success: false,
        reason: "Duplicate Stock ID",
      };
    }

    // Duplicate Chassis Number
    const existingChassis = await prisma.vehicle.findUnique({
      where: {
        chassisNumber: String(row["Chassis No"]).trim(),
      },
    });

    if (existingChassis) {
      return {
        success: false,
        reason: "Duplicate Chassis Number",
      };
    }

    // Create / Find Make
    const make = await getMake(String(row["Company"]).trim());

    // Create / Find Model
    const model = await getModel(make.id, String(row["Model"]).trim());

    // Create / Find Variant
    const variant = await getVariant(model.id, String(row["Variant"]).trim());

    // Pricing
    const fobPrice = Number(row["FOB Price (USD)"]) || 0;
    const serviceCharge = Number(row["Service Charge"]) || 0;
    const inspectionFee = Number(row["Inspection Fee"]) || 0;
    const freightCost = Number(row["Freight Cost"]) || 0;
    const grandTotal = Number(row["Total Cost"]) || 0;

    // Insert Vehicle
    await prisma.vehicle.create({
      data: {
        stockId: String(row["Stock ID"]).trim(),

        status: row["Status"] || "Available",

        variantId: variant.id,

        year: Number(row["Year"]),

        registrationMonth: Number(row["Registration Month"]) || null,

        chassisNumber: String(row["Chassis No"]).trim(),

        auctionGrade: String(row["Auction Grade"] || ""),

        interiorGrade: row["Interior Grade"] || null,

        exteriorGrade: row["Exterior Grade"] || null,

        condition: row["Condition"] || null,

        auctionHouse: row["Auction House"] || null,

        remarks: row["Remarks"] || null,

        mileage: Number(row["Mileage (KM)"]) || 0,

        fuelType: row["Fuel"],

        engineCC: Number(row["Engine CC"]) || 0,

        transmission: row["Transmission"],

        driveType: row["Drive"],

        bodyType: row["Category"],

        doors: Number(row["Doors"]) || null,

        seats: Number(row["Seats"]) || null,

        exteriorColor: row["Exterior Color"],

        length: Number(row["Length (m)"]) || null,

        width: Number(row["Width (m)"]) || null,

        height: Number(row["Height (m)"]) || null,

        vehiclePrice: fobPrice,

        serviceCharge,

        inspectionFee,

        fobPrice,

        freightCost,

        grandTotal,
      },
    });

    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      reason: error.message,
    };
  }
}

// ----------------------------
// Import All Vehicles
// ----------------------------
async function startImport() {
  const rows = readExcel();

  let imported = 0;
  let skipped = 0;
  let failed = 0;

  const startTime = Date.now();

  console.log("Starting Import...\n");

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];

    const result = await importVehicle(row);

    if (result.success) {
      imported++;

      console.log(`[${i + 1}/${rows.length}] ✅ Imported : ${row["Stock ID"]}`);
    } else {
      if (
        result.reason === "Duplicate Stock ID" ||
        result.reason === "Duplicate Chassis Number"
      ) {
        skipped++;

        console.log(
          `[${i + 1}/${rows.length}] ⚠ Skipped : ${row["Stock ID"]} (${result.reason})`,
        );
      } else {
        failed++;

        console.log(`[${i + 1}/${rows.length}] ❌ Failed : ${row["Stock ID"]}`);

        console.log(result.reason);
      }
    }
  }

  const seconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("\n========================================");
  console.log("Import Finished");
  console.log("========================================");
  console.log(`Imported : ${imported}`);
  console.log(`Skipped  : ${skipped}`);
  console.log(`Failed   : ${failed}`);
  console.log(`Total    : ${rows.length}`);
  console.log(`Time     : ${seconds} Seconds`);
  console.log("========================================");
}

// ----------------------------
// Run Import
// ----------------------------
startImport()
  .catch((error) => {
    console.error("\n========================================");
    console.error("IMPORT FAILED");
    console.error("========================================");
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log("\nPrisma disconnected.");
  });
