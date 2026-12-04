import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const colors = {
  ink: "#000000",
  line: "#1f1f1f",
  fg: "#ffffff",
  muted: "#8a8a8a",
  accent: "#ffffff",
};

export function renderOgImage({ label, title }: { label: string; title: string }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: colors.ink,
        color: colors.fg,
        border: `1px solid ${colors.line}`,
      }}
    >
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: colors.muted }}>
        {label.toUpperCase()}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 40 ? 76 : 104,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: -3,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 36, fontWeight: 600 }}>
        ridho
        <div style={{ width: 18, height: 34, marginLeft: 8, background: colors.accent }} />
      </div>
    </div>,
    ogSize,
  );
}
