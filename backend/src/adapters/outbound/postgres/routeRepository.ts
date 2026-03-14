import { prisma } from "../../../infrastructure/db/prisma";

export async function getAllRoutes() {
  return prisma.route.findMany();
}

export async function setBaseline(routeId: string) {
  return prisma.route.update({
    where: { id: routeId },
    data: { isBaseline: true }
  });
}