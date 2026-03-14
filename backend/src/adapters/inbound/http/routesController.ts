import { Request, Response } from "express";
import { getAllRoutes, setBaseline } from "../../outbound/postgres/routeRepository";
import { computeComparison } from "../../../core/application/computeComparison";
import { bankSurplus } from "../../../core/application/bankSurplus";
import { createPool } from "../../../core/application/createPool";

export async function getRoutes(req: Request, res: Response) {
  const routes = await getAllRoutes();
  res.json(routes);
}

export async function markBaseline(req: Request, res: Response) {
  const id = req.params.id as string;
  const route = await setBaseline(id);
  res.json(route);
}

export async function compareRoutes(req: Request, res: Response) {
  const baseline = Number(req.query.baseline);
  const comparison = Number(req.query.comparison);

  const result = computeComparison(baseline, comparison);
  res.json(result);
}

export async function bankCompliance(req: Request, res: Response) {
  const { cb } = req.body;
  const result = bankSurplus(Number(cb));
  res.json(result);
}

export async function poolCompliance(req: Request, res: Response) {
  const members = req.body;
  const result = createPool(members);
  res.json(result);
}