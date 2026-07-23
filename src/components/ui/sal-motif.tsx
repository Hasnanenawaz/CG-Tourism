/**
 * Signature mark: a sal tree — Chhattisgarh's state tree, and the canopy under
 * which ~44% of the state sits — rendered in the dot/dash fill technique of
 * Bastar Gond folk painting rather than as a literal illustration.
 */
export function SalMotif({
  className,
  dotColor = "currentColor",
  strokeColor = "currentColor",
  id = "sal",
}: {
  className?: string;
  dotColor?: string;
  strokeColor?: string;
  id?: string;
}) {
  const patternId = `sal-dots-${id}`;

  return (
    <svg
      viewBox="0 0 240 320"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern id={patternId} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill={dotColor} />
        </pattern>
      </defs>

      {/* trunk */}
      <path
        d="M112 320 L116 210 Q120 195 124 210 L128 320 Z"
        fill={`url(#${patternId})`}
        stroke={strokeColor}
        strokeWidth="1.2"
      />

      {/* canopy — three lobed clusters, sal trees grow broad and layered */}
      <path
        d="M120 60
           C60 60 30 110 40 150
           C15 160 10 205 45 220
           C35 245 60 268 95 258
           C110 285 150 285 165 258
           C200 268 222 240 205 212
           C232 198 228 155 195 145
           C205 105 170 62 120 60 Z"
        fill={`url(#${patternId})`}
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* fine line texture along the canopy's lower edge, echoing Gond linework */}
      <path
        d="M50 200 Q120 235 190 200"
        stroke={strokeColor}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M60 225 Q120 255 180 225"
        stroke={strokeColor}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}
