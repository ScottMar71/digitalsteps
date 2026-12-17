type Tone = "light" | "dark";

/**
 * Precision Steps. Geometry traced from the approved mark:
 * three ascending navy steps, with the top step in signal teal on the right.
 */
export function Logo({ tone = "light" }: { tone?: Tone }) {
  const steps = tone === "dark" ? "#FFFFFF" : "#0F172A";
  const cap = tone === "dark" ? "#14B8A6" : "#0D9488";

  return (
    <span className={`brand-lockup brand-lockup-${tone}`}>
      <svg className="brand-mark" viewBox="0 0 222 206" aria-hidden="true">
        <path fill={steps} d="M0 206V153H53V103H107V52H222V206Z" />
        <rect fill={cap} x="160" y="0" width="62" height="53" />
      </svg>
      <span className="brand-word">Digital Steps</span>
    </span>
  );
}
