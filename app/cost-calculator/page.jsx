"use client";

import { Suspense } from "react";
import CostCalculatorContent from "./CostCalculatorContent";

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6 text-white">Loading...</div>}>
      <CostCalculatorContent />
    </Suspense>
  );
}