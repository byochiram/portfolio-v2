/**
 * Small arrow drawn as SVG, so it looks the same in every font. "out" (↗) marks
 * a link that opens in a new tab; "next" (→) moves to the next item on the page.
 */
export default function Arrow({ kind = "out" }: { kind?: "out" | "next" }) {
  return (
    <svg className="arrow" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path
        d={kind === "out" ? "M3.5 8.5 8.5 3.5M4.5 3.5h4v4" : "M2.5 6h7M6.5 3l3 3-3 3"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
