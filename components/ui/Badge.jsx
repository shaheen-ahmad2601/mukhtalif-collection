'use client';

import { BADGE_COLORS } from '@/constants/colors';

/**
 * Badge component for product labels
 * @param {string} label - Badge label (New, Sale, Bestseller, Luxury)
 * @returns {JSX.Element} Styled badge
 */
export default function Badge({ label }) {
  if (!label) return null;

  const bgColor = BADGE_COLORS[label] || "#888";

  return (
    <span
      style={{
        background: bgColor,
        color: "#fff",
        fontSize: 10,
        fontWeight: 700,
        padding: "3px 8px",
        borderRadius: 3,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
      }}
    >
      {label}
    </span>
  );
}
