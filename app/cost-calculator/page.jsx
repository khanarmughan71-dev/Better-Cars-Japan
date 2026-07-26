"use client";

import { Suspense } from "react";
import CostCalculator from "./CostCalculator";

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6">Loading...</div>}>
      <CostCalculator />
    </Suspense>
  );
}