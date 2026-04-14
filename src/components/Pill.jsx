export default function Pill({ color, children }) {
  return (
    <span
      style={{
        background: color + "15",
        color,
        fontSize: 11,
        fontWeight: 600,
        padding: "3px 10px",
        borderRadius: 9999,
        whiteSpace: "nowrap",
        border: `1px solid ${color}30`,
        letterSpacing: ".02em",
      }}
    >
      {children}
    </span>
  );
}
