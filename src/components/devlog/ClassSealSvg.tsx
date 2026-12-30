import type { HeroClassId } from "@/lib/questTheme";

interface ClassSealSvgProps {
  id: HeroClassId;
  className?: string;
  animateDraw?: boolean;
  drawKey?: number;
}

export default function ClassSealSvg({
  id,
  className = "h-14 w-14",
  animateDraw = false,
  drawKey = 0,
}: ClassSealSvgProps) {
  const drawClass = animateDraw ? "qd-seal-path" : undefined;

  return (
    <svg
      key={animateDraw ? `${id}-${drawKey}` : id}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={animateDraw ? 1.75 : 2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {id === "steward" && (
        <>
          <polygon
            points="24,5 39,14 43,24 39,34 24,43 9,34 5,24 9,14"
            className={drawClass}
            pathLength={100}
          />
          <polygon
            points="24,12 31,24 24,36 17,24"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "100ms" } : undefined}
          />
          <circle
            cx="24"
            cy="24"
            r="2.6"
            fill="currentColor"
            stroke="none"
            className={animateDraw ? "qd-seal-dot" : undefined}
          />
        </>
      )}
      {id === "samurai" && (
        <>
          <path d="M34 10 A16 16 0 1 0 40 28" className={drawClass} pathLength={100} />
          <path
            d="M24 7 L24 41"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "130ms" } : undefined}
          />
          <path
            d="M18 33 L30 33"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "220ms" } : undefined}
          />
        </>
      )}
      {id === "warrior" && (
        <>
          <path
            d="M24 6 L39 12 V25 C39 33.5 32.5 39 24 42 C15.5 39 9 33.5 9 25 V12 Z"
            className={drawClass}
            pathLength={100}
          />
          <path
            d="M16 25 L24 16 L32 25"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "120ms" } : undefined}
          />
          <path
            d="M19 32 L24 27 L29 32"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "210ms" } : undefined}
          />
        </>
      )}
      {id === "ranger" && (
        <>
          <circle cx="24" cy="24" r="18" className={drawClass} pathLength={100} />
          <path
            d="M12 31 L20 18 L25 25 L30 16 L37 31"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "120ms" } : undefined}
          />
          <path
            d="M14 35 Q24 31 34 35"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "220ms" } : undefined}
          />
        </>
      )}
      {id === "scholar" && (
        <>
          <circle cx="24" cy="24" r="17" className={drawClass} pathLength={100} />
          <ellipse
            cx="24"
            cy="24"
            rx="17"
            ry="7.5"
            transform="rotate(-28 24 24)"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "90ms" } : undefined}
          />
          <path
            d="M24 9 L28.5 24 L24 39 L19.5 24 Z"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "170ms" } : undefined}
          />
          <circle
            cx="24"
            cy="24"
            r="2"
            fill="currentColor"
            stroke="none"
            className={animateDraw ? "qd-seal-dot" : undefined}
          />
        </>
      )}
      {id === "mystic" && (
        <>
          <path
            d="M31 11 A14.5 14.5 0 1 0 35 33 A11.5 11.5 0 1 1 31 11 Z"
            className={drawClass}
            pathLength={100}
          />
          <path
            d="M33 13 L33 19 M30 16 L36 16"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "150ms" } : undefined}
          />
          <path
            d="M9 38 Q24 34 39 38"
            className={drawClass}
            pathLength={100}
            style={animateDraw ? { animationDelay: "220ms" } : undefined}
          />
        </>
      )}
    </svg>
  );
}
