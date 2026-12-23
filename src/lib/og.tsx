import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DOT, LEFT_BRACE, RIGHT_BRACE, SHACKLE, STROKE, VIEW } from "@/lib/padlock-geometry";

export const ogSize = { width: 1200, height: 630 };

const font = (weight: number) =>
  readFile(join(process.cwd(), `src/assets/fonts/archivo-${weight}.woff`));

/** The picture shown when a page is shared: the title next to the logo. */
export async function ogImage(title: string, text: string) {
  const [medium, bold] = await Promise.all([font(500), font(700)]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 72,
          background: "#e5a02f",
          color: "#14213d",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 730 }}>
          <div
            style={{
              fontSize: title.length > 34 ? 72 : 92,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.035em",
            }}
          >
            {title}
          </div>
          <div style={{ marginTop: 32, fontSize: 32, fontWeight: 500, lineHeight: 1.35 }}>
            {text}
          </div>
        </div>
        <svg
          width={270}
          height={313}
          viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
          fill="none"
          stroke="#14213d"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={SHACKLE} />
          <path d={LEFT_BRACE} />
          <path d={RIGHT_BRACE} />
          <circle cx={DOT.x} cy={DOT.y} r={DOT.r} fill="#fff7e6" stroke="none" />
        </svg>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Archivo", data: medium, weight: 500 },
        { name: "Archivo", data: bold, weight: 700 },
      ],
    },
  );
}
