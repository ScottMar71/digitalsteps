/** A visible mark for the White-label and Co-branded points. The point text is the accessible name. */
export function CompareMark() {
  return (
    <span className="compare-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}
