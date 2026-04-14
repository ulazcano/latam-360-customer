import { useState, useEffect } from "react";
import Pill from "./Pill";
import OverviewTab from "./OverviewTab";
import OrdenesTab from "./OrdenesTab";
import LoyaltyTab from "./LoyaltyTab";
import DisrupcionesTab from "./DisrupcionesTab";
import CommsTab from "./CommsTab";
import { PASSENGERS, PLIST, tierColors, tierBg, flags, channelIcons } from "../data/passengers";
import { fd } from "../data/utils";

const TABS = [
  { k: "overview", l: "Vista general" },
  { k: "ordenes", l: "Órdenes" },
  { k: "loyalty", l: "LATAM Pass" },
  { k: "disrupciones", l: "Disrupciones" },
  { k: "comms", l: "Comunicaciones" },
];

function genAI(p, q) {
  const l = q.toLowerCase();
  if (l.includes("vuelo") && (l.includes("año") || l.includes("2026")))
    return `${p.name.split(" ")[0]} ha tomado ${p.totalFlightsYTD} vuelos en 2026 (${p.totalFlightsLifetime} lifetime). Rutas: ${p.frequentRoutes.join(", ")}. Cabina: ${p.preferredCabin}.`;
  if (l.includes("milla") && (l.includes("venc") || l.includes("expir")))
    return p.loyalty.milesExpiring.amount > 0
      ? `${p.loyalty.milesExpiring.amount.toLocaleString()} millas vencen el ${fd(p.loyalty.milesExpiring.date)}. Saldo: ${p.milesBalance.toLocaleString()}.`
      : `Sin millas por vencer. Saldo: ${p.milesBalance.toLocaleString()}.`;
  if (l.includes("disrupci") || l.includes("problema") || l.includes("reclam")) {
    const op = p.disruptions.filter((d) => d.status === "Abierto");
    return `${p.disruptions.length} disrupciones (12m). ${op.length > 0 ? `⚠️ ${op.length} abiertas.` : "Todas resueltas."}${p.nps < 50 ? " ⚠️ NPS bajo." : ""}`;
  }
  if (l.includes("quién") || l.includes("quien") || l.includes("resumen"))
    return `${p.name} (${p.docType}: ${p.id})\n${flags[p.country]} ${p.city} · ${p.tier} desde ${fd(p.tierSince)}\n${p.milesBalance.toLocaleString()} millas · ${p.totalFlightsYTD} vuelos 2026 · NPS ${p.nps}\nSegmento: ${p.segment} · Riesgo: ${p.riskChurn}`;
  return `${p.name}: ${p.tier}, ${p.milesBalance.toLocaleString()} millas, ${p.totalFlightsYTD} vuelos, NPS ${p.nps}. ¿Qué aspecto profundizar?`;
}

export default function Dashboard() {
  const [sid, setSid] = useState("16.432.789-3");
  const [tab, setTab] = useState("overview");
  const [chatOpen, setChatOpen] = useState(true);
  const [msgs, setMsgs] = useState([]);
  const [ci, setCi] = useState("");
  const p = PASSENGERS[sid];

  useEffect(() => {
    setMsgs([
      {
        role: "assistant",
        text: `Perfil cargado: ${p.name} (${p.docType}: ${p.id}). ${flags[p.country]} ${p.tier} · ${p.milesBalance.toLocaleString()} millas. ¿Qué necesitas saber?`,
      },
    ]);
    setTab("overview");
  }, [sid]);

  const send = (m) => {
    const q = m || ci;
    if (!q.trim()) return;
    setMsgs((prev) => [...prev, { role: "user", text: q }]);
    setCi("");
    setTimeout(() => setMsgs((prev) => [...prev, { role: "assistant", text: genAI(p, q) }]), 500);
  };
  const sugg = [`¿Quién es ${p.name.split(" ")[0]}?`, "Vuelos este año", "¿Vencen sus millas?", "Disrupciones"];

  return (
    <div style={{ fontFamily: "'Nunito Sans',system-ui,sans-serif", background: "#F5F5F5", minHeight: "100vh", color: "#0B0033" }}>
      {/* HEADER */}
      <div
        style={{
          background: "linear-gradient(90deg,#1B0088,#2A0087)",
          color: "#fff",
          padding: "0 24px",
          height: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 12px rgba(27,0,136,.25)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src="https://s.latamairlines.com/images/header/logo/DesktopNegative.svg" style={{ height: 26, opacity: 0.95 }} alt="LATAM" />
          <div style={{ width: 1, height: 24, background: "rgba(255,255,255,.2)" }} />
          <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-.5px" }}>
            Customer<span style={{ color: "#EE1750" }}>360</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <select
            value={sid}
            onChange={(e) => setSid(e.target.value)}
            style={{
              background: "rgba(255,255,255,.08)",
              border: "1.5px solid rgba(255,255,255,.18)",
              color: "#fff",
              borderRadius: 8,
              padding: "7px 12px",
              fontSize: 13,
              fontFamily: "inherit",
              cursor: "pointer",
              outline: "none",
              maxWidth: 380,
            }}
          >
            {PLIST.map((pl) => (
              <option key={pl.id} value={pl.id} style={{ color: "#000" }}>
                {flags[pl.country]} {pl.name} — {pl.docType}: {pl.id}
              </option>
            ))}
          </select>
          <button
            onClick={() => setChatOpen(!chatOpen)}
            style={{
              background: chatOpen ? "#EE1750" : "rgba(255,255,255,.1)",
              border: "none",
              color: "#fff",
              borderRadius: 8,
              padding: "7px 16px",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: "pointer",
              boxShadow: chatOpen ? "0 4px 16px rgba(238,23,80,.25)" : "none",
            }}
          >
            🤖 Agente IA
          </button>
        </div>
      </div>

      <div style={{ display: "flex", minHeight: "calc(100vh - 56px)" }}>
        {/* SIDEBAR */}
        <div style={{ width: 255, background: "#fff", borderRight: "1px solid #E8E8E8", padding: "20px 16px", flexShrink: 0, overflowY: "auto" }}>
          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: tierBg[p.tier],
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 700,
                margin: "0 auto 8px",
              }}
            >
              {p.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#0B0033" }}>{p.name}</div>
            <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 8, flexWrap: "wrap" }}>
              <Pill color={tierColors[p.tier]}>{p.tier}</Pill>
              <Pill color="#4A90D9">{p.segment}</Pill>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#6F727A", display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              [p.docType, p.id],
              ["LATAM Pass", p.latamPassId],
              ["Email", p.email],
              ["Teléfono", p.phone],
              ["Nacimiento", `${fd(p.birthDate)} (${p.age})`],
              ["Género", p.gender],
              ["Nacionalidad", `${flags[p.country]} ${p.nationality}`],
              ["Ciudad", p.city],
              ["Cabina pref.", p.preferredCabin],
              ["Asiento pref.", p.preferredSeat],
              ["Últ. actividad", fd(p.lastActivity)],
            ].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{l}</span>
                <span
                  style={{
                    color: "#0B0033",
                    fontWeight: 500,
                    textAlign: "right",
                    maxWidth: 130,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #E8E8E8" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#6F727A", marginBottom: 8, textTransform: "uppercase", letterSpacing: ".04em" }}>
              Rutas frecuentes
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {p.frequentRoutes.map((r) => (
                <span key={r} style={{ background: "rgba(27,0,136,.06)", color: "#1B0088", fontSize: 11, padding: "3px 8px", borderRadius: 6, fontWeight: 600 }}>
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <div style={{ display: "flex", gap: 0, borderBottom: "2px solid #E8E8E8", background: "#fff", padding: "0 16px", overflowX: "auto" }}>
            {TABS.map((t) => (
              <button
                key={t.k}
                onClick={() => setTab(t.k)}
                style={{
                  padding: "14px 18px",
                  fontSize: 13,
                  fontWeight: tab === t.k ? 600 : 500,
                  fontFamily: "inherit",
                  color: tab === t.k ? "#1B0088" : "#6F727A",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  borderBottom: tab === t.k ? "3px solid #EE1750" : "3px solid transparent",
                  marginBottom: -2,
                  whiteSpace: "nowrap",
                  transition: "all .2s cubic-bezier(.4,0,.2,1)",
                }}
              >
                {t.l}
              </button>
            ))}
          </div>
          <div style={{ padding: 20, overflowY: "auto", flex: 1 }}>
            {tab === "overview" && <OverviewTab p={p} />}
            {tab === "ordenes" && <OrdenesTab p={p} />}
            {tab === "loyalty" && <LoyaltyTab p={p} />}
            {tab === "disrupciones" && <DisrupcionesTab p={p} />}
            {tab === "comms" && <CommsTab p={p} />}
          </div>
        </div>

        {/* CHAT */}
        {chatOpen && (
          <div style={{ width: 310, background: "#fff", borderLeft: "1px solid #E8E8E8", display: "flex", flexDirection: "column", flexShrink: 0 }}>
            <div style={{ padding: "14px 16px", borderBottom: "1px solid #E8E8E8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0B0033" }}>🤖 Agente C360</div>
                <div style={{ fontSize: 11, color: "#6F727A" }}>Asistente IA · Lenguaje natural</div>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", color: "#6F727A", cursor: "pointer", fontSize: 16 }}>
                ✕
              </button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
              {msgs.map((m, i) => (
                <div
                  key={i}
                  style={{
                    alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                    background: m.role === "user" ? "#1B0088" : "#F5F5F5",
                    color: m.role === "user" ? "#fff" : "#0B0033",
                    padding: "10px 14px",
                    borderRadius: 12,
                    maxWidth: "92%",
                    fontSize: 13,
                    lineHeight: 1.55,
                    whiteSpace: "pre-line",
                    borderBottomRightRadius: m.role === "user" ? 4 : 12,
                    borderBottomLeftRadius: m.role === "assistant" ? 4 : 12,
                    border: m.role === "assistant" ? "1px solid #E8E8E8" : "none",
                  }}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div style={{ padding: "10px 12px", borderTop: "1px solid #E8E8E8" }}>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 }}>
                {sugg.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => send(s)}
                    style={{
                      background: "#F5F5F5",
                      border: "1px solid #E8E8E8",
                      borderRadius: 6,
                      padding: "4px 8px",
                      fontSize: 10,
                      color: "#6F727A",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  value={ci}
                  onChange={(e) => setCi(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Pregunta sobre el pasajero..."
                  style={{
                    flex: 1,
                    border: "1.5px solid #E8E8E8",
                    borderRadius: 8,
                    padding: "9px 12px",
                    fontSize: 13,
                    fontFamily: "inherit",
                    background: "#fff",
                    color: "#0B0033",
                    outline: "none",
                  }}
                />
                <button
                  onClick={() => send()}
                  style={{
                    background: "#EE1750",
                    border: "none",
                    color: "#fff",
                    borderRadius: 8,
                    padding: "9px 16px",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    boxShadow: "0 4px 16px rgba(238,23,80,.25)",
                  }}
                >
                  Enviar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
