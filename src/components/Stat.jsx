export default function Stat({ label, value, sub, accent }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 16,
        flex: 1,
        minWidth: 120,
        boxShadow: "0 1px 3px rgba(0,0,0,.06)",
        border: "1px solid rgba(0,0,0,.04)",
        transition: "all .25s cubic-bezier(.4,0,.2,1)",
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: "#6F727A",
          marginBottom: 4,
          textTransform: "uppercase",
          letterSpacing: ".04em",
          fontWeight: 500,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 700,
          color: accent || "#0B0033",
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 11, color: "#6F727A", marginTop: 4 }}>
          {sub}
        </div>
      )}
    </div>
  );
}
