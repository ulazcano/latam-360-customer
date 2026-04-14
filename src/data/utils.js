export function fmt(n, c) {
  if (c === "BRL") return "R$" + n.toLocaleString("pt-BR");
  if (c === "USD") return "US$" + n.toLocaleString("en-US");
  return "$" + n.toLocaleString("es-CL");
}

export function fd(d) {
  return new Date(d + "T12:00:00").toLocaleDateString("es-CL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
