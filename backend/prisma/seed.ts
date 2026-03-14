import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.route.createMany({
    data: [
      {
        routeId: "R1",
        vesselType: "Container",
        fuelType: "VLSFO",
        year: 2024,
        ghgIntensity: 92.5,
        fuelConsumption: 500,
        distance: 1200,
        totalEmissions: 46250,
        isBaseline: false
      },
      {
        routeId: "R2",
        vesselType: "Bulk Carrier",
        fuelType: "LNG",
        year: 2024,
        ghgIntensity: 80.2,
        fuelConsumption: 420,
        distance: 900,
        totalEmissions: 33684,
        isBaseline: false
      }
    ]
  });
}

main().finally(() => prisma.$disconnect());