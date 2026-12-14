import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/brand/Logo";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#f7f6f2",
        color: "#0f172a",
        padding: 86,
        fontSize: 84,
      }}
    >
      <LogoMark size={130} />
      <div>Systemaura Solutions</div>
      <div style={{ fontSize: 48, color: "#2563eb", marginTop: 50 }}>
        Custom software and business automation
      </div>
      <div style={{ fontSize: 38, marginTop: 24 }}>Melbourne, Australia</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
