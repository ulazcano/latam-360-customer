import Bar from "./Bar";
import Stat from "./Stat";
import { tierColors, tierBg } from "../data/passengers";
import { fd } from "../data/utils";
import { S } from "./styles";

export default function LoyaltyTab({ p }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
        <div
          style={{
            flex: 1,
            background: tierBg[p.tier],
            borderRadius: 16,
            padding: 24,
            color: "#fff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, background: "rgba(255,255,255,.08)", borderRadius: "50%" }} />
          <div style={{ fontSize: 11, opacity: 0.7, textTransform: "uppercase", letterSpacing: 1 }}>LATAM Pass</div>
          <div style={{ fontSize: 30, fontWeight: 800, margin: "8px 0 2px" }}>{p.tier}</div>
          <div style={{ fontSize: 13, opacity: 0.8 }}>Desde {fd(p.tierSince)}</div>
          <div style={{ marginTop: 16, fontSize: 13 }}>
            <span style={{ fontWeight: 800, fontSize: 24 }}>{p.milesBalance.toLocaleString()}</span> millas
          </div>
          {p.nextTier !== "—" && (
            <>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 6 }}>
                Calificación: {p.qualifyingPoints}/{p.nextTierPoints} → {p.nextTier}
              </div>
              <Bar value={p.qualifyingPoints} max={p.nextTierPoints} color="rgba(255,255,255,.6)" />
            </>
          )}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          <Stat label="Millas 2026" value={p.milesYTD.toLocaleString()} accent={tierColors[p.tier]} />
          <Stat
            label="Por vencer"
            value={p.loyalty.milesExpiring.amount > 0 ? p.loyalty.milesExpiring.amount.toLocaleString() : "Ninguna"}
            accent={p.loyalty.milesExpiring.amount > 0 ? "#EE1750" : "#00A859"}
            sub={p.loyalty.milesExpiring.date !== "—" ? `Vencen ${fd(p.loyalty.milesExpiring.date)}` : ""}
          />
          <Stat label="Lifetime" value={p.lifetimeMiles.toLocaleString()} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ ...S.card, flex: 2 }}>
          <div style={S.cardTitle}>Movimientos recientes</div>
          {p.loyalty.history.map((h, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #E8E8E8", fontSize: 13 }}>
              <div>
                <div style={{ fontWeight: 500, color: "#0B0033" }}>{h.desc}</div>
                <div style={{ color: "#6F727A", fontSize: 11 }}>{fd(h.date)}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                {h.earned > 0 && <div style={{ color: "#00A859", fontWeight: 600 }}>+{h.earned.toLocaleString()}</div>}
                {h.redeemed > 0 && <div style={{ color: "#EE1750", fontWeight: 600 }}>-{h.redeemed.toLocaleString()}</div>}
              </div>
            </div>
          ))}
        </div>
        <div style={{ ...S.card, flex: 1 }}>
          <div style={S.cardTitle}>Beneficios {p.tier}</div>
          {p.loyalty.benefits.map((b, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 0", fontSize: 13, color: "#0B0033" }}>
              <span style={{ color: tierColors[p.tier], fontWeight: 700 }}>✓</span> {b}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
