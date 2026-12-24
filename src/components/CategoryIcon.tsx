"use client";

const paths: Record<string, string> = {
  SaaS: "M3 7h18M3 12h18M3 17h18",
  Manufacturing:
    "M4 21h16M6 21V9l6-4 6 4v12M10 21v-6h4v6",
  Enterprise:
    "M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M13 9h.01M9 13h.01M13 13h.01M9 17h.01M13 17h.01",
  "AI/ML":
    "M12 2a4 4 0 014 4v1a3 3 0 013 3v4a3 3 0 01-3 3v1a4 4 0 01-8 0v-1a3 3 0 01-3-3v-4a3 3 0 013-3V6a4 4 0 014-4z M9 10v4 M15 10v4",
  "Real-Time":
    "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83",
  Finance:
    "M3 3v18h18 M7 14l4-4 4 4 5-5",
  "Developer Tools":
    "M16 18l6-6-6-6 M8 6l-6 6 6 6",
  Performance:
    "M13 2L3 14h7l-1 8 10-12h-7l1-8z",
};

export default function CategoryIcon({ category, size = 14 }: { category: string; size?: number }) {
  const d = paths[category] ?? paths.SaaS;
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {d.split(" M").map((seg, i) => (
        <path key={i} d={i === 0 ? seg : `M${seg}`} />
      ))}
    </svg>
  );
}
