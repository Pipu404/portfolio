import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#ffffff",
          color: "#111827",
        }}
      >
        <div style={{ fontSize: 96, color: "#2d4a8a", fontFamily: "monospace" }}>{"</>"}</div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 16 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#2d4a8a", marginTop: 12 }}>
          {`${profile.title} · ${profile.subtitle}`}
        </div>
        <div style={{ fontSize: 28, color: "#4b5563", marginTop: 24 }}>
          IT Undergraduate · University of Moratuwa
        </div>
      </div>
    ),
    size,
  );
}
