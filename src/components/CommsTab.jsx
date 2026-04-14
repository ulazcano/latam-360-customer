import Pill from "./Pill";
import { statusColors, channelIcons } from "../data/passengers";
import { fd } from "../data/utils";
import { S } from "./styles";

export default function CommsTab({ p }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {p.comms.map((c) => (
        <div key={c.id} style={S.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontSize: 20 }}>{channelIcons[c.channel] || "\u{1F4CB}"}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#0B0033" }}>{c.subject}</div>
                <div style={{ fontSize: 11, color: "#6F727A" }}>
                  {fd(c.date)} · {c.channel} · {c.type}
                </div>
              </div>
            </div>
            <Pill color={statusColors[c.status]}>{c.status}</Pill>
          </div>
          <div style={{ fontSize: 13, color: "#6F727A", margin: "10px 0 4px", fontStyle: "italic" }}>"{c.preview}"</div>
          <div style={{ fontSize: 12, color: "#0B0033" }}>Atendido por: {c.agent}</div>
        </div>
      ))}
    </div>
  );
}
