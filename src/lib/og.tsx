import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const font = (weight: number) =>
  readFile(join(process.cwd(), `src/assets/fonts/mona-sans-${weight}.woff`));

/** The picture shown when a page is shared: a thin surface, a solid base. */
export async function ogImage(surface: string, base: string, text: string) {
  const [light, regular, heavy] = await Promise.all([font(300), font(400), font(800)]);
  const longest = Math.max(surface.length, base.length);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf7ee",
          color: "#15161f",
          fontFamily: "Mona Sans",
        }}
      >
        <div style={{ height: 6, background: "#2a34d6" }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "0 70px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: longest > 26 ? 80 : 108,
              lineHeight: 1,
              letterSpacing: "-0.05em",
            }}
          >
            {surface && <div style={{ fontWeight: 300 }}>{surface}</div>}
            <div style={{ fontWeight: 800 }}>{base}</div>
          </div>
          <div style={{ marginTop: 34, fontSize: 32, fontWeight: 400, lineHeight: 1.35 }}>
            {text}
          </div>
        </div>
        <div
          style={{
            height: 96,
            display: "flex",
            alignItems: "center",
            padding: "0 70px",
            background: "#2a34d6",
            color: "#fff",
            fontSize: 30,
            fontWeight: 400,
          }}
        >
          talhamajid.me
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Mona Sans", data: light, weight: 300 },
        { name: "Mona Sans", data: regular, weight: 400 },
        { name: "Mona Sans", data: heavy, weight: 800 },
      ],
    },
  );
}
