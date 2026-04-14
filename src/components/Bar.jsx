export default function Bar({ value, max, color }) {
  return (
    <div
      style={{
        width: "100%",
        height: 6,
        background: "rgba(255,255,255,.2)",
        borderRadius: 3,
        overflow: "hidden",
        marginTop: 6,
      }}
    >
      <div
        style={{
          width: `${Math.min((value / max) * 100, 100)}%`,
          height: "100%",
          background: color,
          borderRadius: 3,
          transition: "width .5s cubic-bezier(.4,0,.2,1)",
        }}
      />
    </div>
  );
}
