import { Request, Response } from "express";
import { getAllRoutes, setBaseline } from "../../outbound/postgres/routeRepository";

export async function getRoutes(req: Request, res: Response) {
  const routes = await getAllRoutes();
  res.json(routes);
}

export async function markBaseline(req: Request, res: Response) {
  const id = req.params.id as string;

  const route = await setBaseline(id);

  res.json(route);
}