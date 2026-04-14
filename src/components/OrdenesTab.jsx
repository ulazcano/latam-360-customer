import Pill from "./Pill";
import { statusColors } from "../data/passengers";
import { fmt, fd } from "../data/utils";
import { S } from "./styles";

export default function OrdenesTab({ p }) {
  return (
    <div style={{ ...S.card, padding: 0, overflow: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "#F5F5F5", borderBottom: "2px solid #E8E8E8" }}>
            {["Orden", "Fecha", "Ruta", "Vuelo", "Cabina", "Pax", "Monto", "Estado"].map((h) => (
              <th
                key={h}
                style={{
                  padding: "12px",
                  textAlign: "left",
                  fontWeight: 600,
                  color: "#6F727A",
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: ".04em",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {p.orders.map((o) => (
            <tr key={o.id} style={{ borderBottom: "1px solid #E8E8E8" }}>
              <td style={{ padding: "10px 12px", fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#6F727A" }}>{o.id}</td>
              <td style={{ padding: "10px 12px" }}>{fd(o.date)}</td>
              <td style={{ padding: "10px 12px", fontWeight: 600 }}>{o.route}</td>
              <td style={{ padding: "10px 12px" }}>{o.flight}</td>
              <td style={{ padding: "10px 12px" }}>
                <Pill color={o.cabin.includes("Business") || o.cabin === "First" ? "#1B0088" : o.cabin.includes("Premium") ? "#4A90D9" : "#6F727A"}>
                  {o.cabin}
                </Pill>
              </td>
              <td style={{ padding: "10px 12px", textAlign: "center" }}>{o.pax}</td>
              <td style={{ padding: "10px 12px", fontWeight: 600 }}>{fmt(o.amount, o.currency)}</td>
              <td style={{ padding: "10px 12px" }}>
                <Pill color={statusColors[o.status]}>{o.status}</Pill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
