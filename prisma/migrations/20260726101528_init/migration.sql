-- CreateTable
CREATE TABLE "Make" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Model" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "makeId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Model_makeId_fkey" FOREIGN KEY ("makeId") REFERENCES "Make" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Variant" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "modelId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Variant_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Vehicle" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "stockId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Available',
    "variantId" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "registrationMonth" INTEGER,
    "chassisNumber" TEXT NOT NULL,
    "auctionGrade" TEXT NOT NULL,
    "interiorGrade" TEXT,
    "exteriorGrade" TEXT,
    "condition" TEXT,
    "auctionHouse" TEXT,
    "remarks" TEXT,
    "mileage" INTEGER NOT NULL,
    "fuelType" TEXT NOT NULL,
    "engineCC" INTEGER NOT NULL,
    "transmission" TEXT NOT NULL,
    "driveType" TEXT NOT NULL,
    "bodyType" TEXT NOT NULL,
    "doors" INTEGER,
    "seats" INTEGER,
    "exteriorColor" TEXT NOT NULL,
    "length" REAL,
    "width" REAL,
    "height" REAL,
    "vehiclePrice" REAL NOT NULL,
    "serviceCharge" REAL NOT NULL,
    "inspectionFee" REAL NOT NULL,
    "fobPrice" REAL NOT NULL,
    "freightCost" REAL NOT NULL,
    "grandTotal" REAL NOT NULL,
    "imageUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Vehicle_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "Variant" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Make_name_key" ON "Make"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Model_makeId_name_key" ON "Model"("makeId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_modelId_name_key" ON "Variant"("modelId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_stockId_key" ON "Vehicle"("stockId");

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_chassisNumber_key" ON "Vehicle"("chassisNumber");
