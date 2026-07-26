import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET() {
  try {
    const vehicles = await prisma.vehicle.findMany({
      orderBy: {
        id: "desc",
      },
      include: {
        variant: {
          include: {
            model: {
              include: {
                make: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      count: vehicles.length,
      vehicles,
    });
  } catch (error) {
    console.error("Vehicle API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load vehicles.",
      },
      {
        status: 500,
      }
    );
  }
}