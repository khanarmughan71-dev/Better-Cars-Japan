"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import VehicleSearch from "../components/VehicleSearch";

export default function InventoryPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {
      router.replace("/");
      return;
    }

    setAuthorized(true);
  }, [router]);

  if (!authorized) {
    return null; // or a loading spinner
  }

  return <VehicleSearch />;
}