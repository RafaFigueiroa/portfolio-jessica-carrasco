type SectionCurveProps = { edge: "top" | "bottom"; fill: string };

export default function SectionCurve({ edge, fill }: SectionCurveProps) {
  const path = edge === "top"
    ? "M0 0H1440V24C1200 14 1010 12 720 34C430 56 220 54 0 32Z"
    : "M0 32C220 54 430 56 720 34C1010 12 1200 14 1440 24V64H0Z";

  return <svg
    aria-hidden="true"
    focusable="false"
    className={`pointer-events-none absolute left-0 z-0 block h-14 w-full ${edge === "top" ? "top-0" : "bottom-0"}`}
    viewBox="0 0 1440 64"
    preserveAspectRatio="none"
  >
    <path d={path} fill={fill} />
  </svg>;
}
