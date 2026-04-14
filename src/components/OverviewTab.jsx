import Pill from "./Pill";
import Stat from "./Stat";
import { tierColors, statusColors, channelIcons } from "../data/passengers";
import { fmt, fd } from "../data/utils";
import { S } from "./styles";

export default function OverviewTab({ p }) {
  const oc = p.comms.filter((c) => c.status === "Abierto").length;
  const nf = p.orders.find((o) => o.status === "Confirmado");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={S.row}>
        <Stat label="Vuelos 2026" value={p.totalFlightsYTD} sub={`${p.totalFlightsLifetime} lifetime`} />
        <Stat
          label="Millas"
          value={p.milesBalance.toLocaleString()}
          accent={tierColors[p.tier]}
          sub={p.loyalty.milesExpiring.amount > 0 ? `${p.loyalty.milesExpiring.amount.toLocaleString()} vencen` : "Sin vencimiento"}
        />
        <Stat
          label="NPS"
          value={p.nps}
          accent={p.nps >= 70 ? "#00A859" : p.nps >= 50 ? "#F5A623" : "#EE1750"}
          sub={p.nps >= 70 ? "Promotor" : p.nps >= 50 ? "Pasivo" : "Detractor"}
        />
        <Stat
          label="Riesgo churn"
          value={p.riskChurn}
          accent={p.riskChurn === "Bajo" || p.riskChurn === "Muy bajo" ? "#00A859" : p.riskChurn === "Medio" ? "#F5A623" : "#EE1750"}
        />
      </div>
      <div style={S.row}>
        <Stat
          label="Disrupciones"
          value={p.disruptions.length}
          sub={`${p.disruptions.filter((d) => d.status === "Abierto").length} abiertas`}
          accent={p.disruptions.length > 2 ? "#EE1750" : "#F5A623"}
        />
        <Stat label="Tickets abiertos" value={oc} accent={oc > 0 ? "#EE1750" : "#00A859"} />
        <Stat
          label="Próximo vuelo"
          value={nf ? fd(nf.date).split(" ").slice(0, 2).join(" ") : "—"}
          accent="#4A90D9"
          sub={nf ? `${nf.route} ${nf.flight}` : "Sin vuelos"}
        />
        <Stat label="Gasto prom." value={fmt(p.avgSpendPerTrip, p.orders[0]?.currency)} sub="por viaje" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={S.card}>
          <div style={S.cardTitle}>Últimas órdenes</div>
          {p.orders.slice(0, 4).map((o) => (
            <div key={o.id} style={S.listItem}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: S.fg }}>{o.route}</div>
                <div style={{ fontSize: 11, color: S.mt }}>
                  {fd(o.date)} · {o.flight}
                </div>
              </div>
              <Pill color={statusColors[o.status]}>{o.status}</Pill>
            </div>
          ))}
        </div>
        <div style={S.card}>
          <div style={S.cardTitle}>Comunicaciones</div>
          {p.comms.slice(0, 4).map((c) => (
            <div key={c.id} style={S.listItem}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: S.fg }}>
                  {channelIcons[c.channel] || "\u{1F4CB}"} {c.subject}
                </div>
                <div style={{ fontSize: 11, color: S.mt }}>{fd(c.date)}</div>
              </div>
              <Pill color={statusColors[c.status]}>{c.status}</Pill>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
