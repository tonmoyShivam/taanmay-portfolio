export function ArchitectureDiagram() {
  const nodes = [
    { id: "user", label: "User / Wallet", x: 50, y: 8 },
    { id: "app", label: "React App", x: 50, y: 24 },
    { id: "api", label: "API Gateway", x: 50, y: 40 },
    { id: "backend", label: "Backend API", x: 28, y: 58 },
    { id: "chain", label: "Blockchain", x: 72, y: 58 },
    { id: "db", label: "Database", x: 28, y: 76 },
    { id: "sc", label: "Smart Contract", x: 72, y: 76 },
    { id: "cloud", label: "Cloud / IPFS", x: 50, y: 92 },
  ];

  const edges: Array<[string, string]> = [
    ["user", "app"],
    ["app", "api"],
    ["api", "backend"],
    ["api", "chain"],
    ["backend", "db"],
    ["chain", "sc"],
    ["db", "cloud"],
    ["sc", "cloud"],
  ];

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <figure className="my-10 overflow-hidden rounded-2xl border border-border bg-[var(--muted-surface)] p-4 md:p-8">
      <figcaption className="meta mb-6">Architecture — conceptual flow</figcaption>
      <svg
        viewBox="0 0 100 100"
        role="img"
        aria-label="Blockchain supply chain style architecture: user to app to API, then backend database and blockchain smart contracts joining at cloud and IPFS"
        className="mx-auto h-auto w-full max-w-xl text-fg"
      >
        {edges.map(([from, to]) => {
          const a = byId[from];
          const b = byId[to];
          return (
            <line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y + 3.2}
              x2={b.x}
              y2={b.y - 3.2}
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="0.35"
            />
          );
        })}
        {nodes.map((n) => (
          <g key={n.id}>
            <rect
              x={n.x - 14}
              y={n.y - 3.5}
              width="28"
              height="7"
              rx="1.5"
              fill="var(--bg)"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="0.35"
            />
            <text
              x={n.x}
              y={n.y + 0.8}
              textAnchor="middle"
              fontSize="2.6"
              fill="currentColor"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
