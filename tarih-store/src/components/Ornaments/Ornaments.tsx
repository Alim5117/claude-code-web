import { useId } from "react";
import "./Ornaments.css";

/* Қошқар мүйіз: one pair of ram horns, drawn upwards from (50,50). */
const HORNS =
  "M50 50V26C50 8 22 4 16 20C11 34 28 42 33 31C36 24 29 19 25 24M50 26C50 8 78 4 84 20C89 34 72 42 67 31C64 24 71 19 75 24";

export function Medallion({ className = "" }: { className?: string }) {
  return (
    <svg className={`ornament medallion ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="49" />
      <circle cx="50" cy="50" r="45" strokeDasharray="1 4" />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d={HORNS} transform={`rotate(${a} 50 50) translate(10 6) scale(.8)`} />
      ))}
      <circle cx="50" cy="50" r="5" />
    </svg>
  );
}

export function Shanyrak({ className = "" }: { className?: string }) {
  return (
    <svg className={`ornament shanyrak ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="34" strokeWidth="3" />
      <circle cx="50" cy="50" r="28" />
      {[-10, 0, 10].map((o) => (
        <g key={o}>
          <path d={`M${50 + o} 23Q${50 + o * 1.8} 50 ${50 + o} 77`} />
          <path d={`M23 ${50 + o}Q50 ${50 + o * 1.8} 77 ${50 + o}`} />
        </g>
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d="M50 16V3" transform={`rotate(${i * 15} 50 50)`} />
      ))}
    </svg>
  );
}

export function HornBorder({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`ornament horn-border ${className}`} width="100%" height="48" aria-hidden="true">
      <defs>
        <pattern id={id} width="64" height="48" patternUnits="userSpaceOnUse">
          <path d={HORNS} transform="translate(0 -4) scale(.64 .96)" />
          <path d="M0 47H64M32 44l3 3-3 3-3-3z" />
        </pattern>
      </defs>
      <rect width="100%" height="48" fill={`url(#${id})`} stroke="none" />
    </svg>
  );
}
