import Pill from "./Pill";
import { severityColors, statusColors } from "../data/passengers";
import { fd } from "../data/utils";
import { S } from "./styles";

export default function DisrupcionesTab({ p }) {
  if (!p.disruptions.length) {
    return <div style={{ padding: 40, textAlign: "center", color: "#6F727A" }}>Sin disrupciones registradas</div>;
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {p.disruptions.map((d) => (
        <div key={d.id} style={{ ...S.card, borderLeft: `4px solid ${severityColors[d.severity]}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#0B0033" }}>{d.type}</span>
                <Pill color={severityColors[d.severity]}>{d.severity}</Pill>
                <Pill color={statusColors[d.status]}>{d.status}</Pill>
              </div>
              <div style={{ fontSize: 11, color: "#6F727A", marginTop: 4 }}>
                {d.flight} · {fd(d.date)} · {d.id}
              </div>
            </div>
            <span style={{ fontSize: 11, color: "#6F727A", fontWeight: 500 }}>{d.daysOpen}d</span>
          </div>
          <div style={{ fontSize: 13, margin: "6px 0", color: "#0B0033" }}>{d.desc}</div>
          <div style={{ fontSize: 12, color: d.status === "Abierto" ? "#EE1750" : "#00A859", fontWeight: 600 }}>{d.resolution}</div>
        </div>
      ))}
    </div>
  );
}
