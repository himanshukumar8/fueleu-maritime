import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

type Route = {
  routeId: string;
  vesselType: string;
  fuelType: string;
  fuelConsumption: number;
  distance: number;
  ghgActual: number;
};

export default function App() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [baseline, setBaseline] = useState("");
  const [comparison, setComparison] = useState("");
  const [compareResult, setCompareResult] = useState<any>(null);

  const [bankValue, setBankValue] = useState("");
  const [bankResult, setBankResult] = useState<any>(null);

  const [poolInput, setPoolInput] = useState(
    `[{"shipId":"ShipA","cb":-5000},{"shipId":"ShipB","cb":7000}]`
  );
  const [poolResult, setPoolResult] = useState<any>(null);

  const API = "http://localhost:3000";

  useEffect(() => {
    axios.get(`${API}/routes`).then((res) => setRoutes(res.data));
  }, []);

  async function runComparison() {
    const res = await axios.get(
      `${API}/routes/comparison?baseline=${baseline}&comparison=${comparison}`
    );
    setCompareResult(res.data);
  }

  async function runBank() {
    const res = await axios.post(`${API}/bank`, {
      cb: Number(bankValue),
    });
    setBankResult(res.data);
  }

  async function runPool() {
    const res = await axios.post(`${API}/pool`, JSON.parse(poolInput));
    setPoolResult(res.data);
  }

  return (
    <div className="container">
      <h1>FuelEU Maritime Dashboard</h1>

      <section>
        <h2>Routes</h2>
        <table>
          <thead>
            <tr>
              <th>Route</th>
              <th>Vessel</th>
              <th>Fuel</th>
              <th>Consumption</th>
              <th>Distance</th>
              <th>GHG</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.routeId}>
                <td>{r.routeId}</td>
                <td>{r.vesselType}</td>
                <td>{r.fuelType}</td>
                <td>{r.fuelConsumption}</td>
                <td>{r.distance}</td>
                <td>{r.ghgActual}</td>
                <td
                  style={{
                    color: r.ghgActual < 90 ? "lightgreen" : "tomato",
                    fontWeight: "bold",
                  }}
                >
                  {r.ghgActual < 90 ? "Compliant" : "Non-Compliant"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Comparison</h2>

        <input
          placeholder="Baseline"
          value={baseline}
          onChange={(e) => setBaseline(e.target.value)}
        />

        <input
          placeholder="Comparison"
          value={comparison}
          onChange={(e) => setComparison(e.target.value)}
        />

        <button onClick={runComparison}>Compare</button>

        {compareResult && (
          <div>
            <p>
              Percent Difference: {compareResult.percentDiff.toFixed(2)}%
            </p>
            <p>
              Status: {compareResult.compliant ? "Compliant" : "Non-Compliant"}
            </p>
          </div>
        )}
      </section>

      <section>
        <h2>Banking</h2>

        <input
          placeholder="Compliance Balance"
          value={bankValue}
          onChange={(e) => setBankValue(e.target.value)}
        />

        <button onClick={runBank}>Bank</button>

        {bankResult && <p>Banked Amount: {bankResult.bankedAmount}</p>}
      </section>

      <section>
        <h2>Pooling</h2>

        <textarea
          rows={4}
          value={poolInput}
          onChange={(e) => setPoolInput(e.target.value)}
        />

        <button onClick={runPool}>Run Pool</button>

        {poolResult && (
          <table>
            <thead>
              <tr>
                <th>Ship</th>
                <th>Before</th>
                <th>After</th>
              </tr>
            </thead>
            <tbody>
              {poolResult.map((r: any) => (
                <tr key={r.shipId}>
                  <td>{r.shipId}</td>
                  <td>{r.cb_before}</td>
                  <td>{r.cb_after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}