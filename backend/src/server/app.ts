import express from "express";
import cors from "cors";
import {
  getRoutes,
  markBaseline,
  compareRoutes,
  bankCompliance,
  poolCompliance
} from "../adapters/inbound/http/routesController";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/routes", getRoutes);

app.post("/routes/:id/baseline", markBaseline);

app.get("/routes/comparison", compareRoutes);

app.post("/bank", bankCompliance);

app.post("/pool", poolCompliance);

export default app;