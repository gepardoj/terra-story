import type { JSX } from "preact/jsx-runtime";

export function OxygenIcon(props: JSX.IntrinsicElements["svg"]) {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" {...props}>
      <circle
        cx="8"
        cy="8"
        r="7"
        stroke="lightblue"
        stroke-width="1"
        fill="none"
      />
      <circle
        cx="12"
        cy="12"
        r="7"
        stroke="lightblue"
        stroke-width="1"
        fill="none"
      />
    </svg>
  );
}
