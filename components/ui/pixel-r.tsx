const ROWS = ["111100", "100010", "100010", "111100", "101000", "100100", "100012"];

type PixelRProps = {
  size?: number;
  gap?: number;
  animated?: boolean;
  className?: string;
};

export function PixelR({ size = 9, gap = 3, animated = false, className = "" }: PixelRProps) {
  const step = size + gap;
  const width = 6 * step - gap;
  const height = 7 * step - gap;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className={`overflow-visible ${animated ? "origin-bottom animate-mascot-hop motion-reduce:animate-none" : ""} ${className}`}
    >
      {ROWS.flatMap((row, y) =>
        row
          .split("")
          .map((cell, x) =>
            cell === "0" ? null : (
              <rect
                key={`${x}-${y}`}
                x={x * step}
                y={y * step}
                width={size}
                height={size}
                rx={size * 0.17}
                style={animated && cell === "1" ? { animationDelay: `${(x + y) * 80}ms` } : undefined}
                className={`fill-fg ${
                  animated
                    ? cell === "2"
                      ? "animate-blink motion-reduce:animate-none"
                      : "animate-pixel-wave motion-reduce:animate-none"
                    : ""
                }`}
              />
            ),
          ),
      )}
    </svg>
  );
}
