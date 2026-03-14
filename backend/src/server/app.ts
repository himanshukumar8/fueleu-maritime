import express from "express";
import cors from "cors";
import { getRoutes, markBaseline } from "../adapters/inbound/http/routesController";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.get("/routes", getRoutes);
app.post("/routes/:id/baseline", markBaseline);

export default app;