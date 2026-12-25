import Image from "next/image";
import screen from "@/assets/work/unimate-timetable.webp";

export const layerNames = ["Data", "Security", "Logic", "Interface"] as const;

const style = (i: number) => ({ "--i": i }) as React.CSSProperties;

const rows = [
  ["CS-301", "1", "11:00", "12:30", "Lab 3"],
  ["CS-303", "3", "09:00", "10:30", "B-12"],
  ["CS-301", "3", "11:00", "12:30", "Lab 3"],
  ["CS-305", "4", "14:00", "15:30", "B-07"],
  ["CS-303", "5", "09:00", "10:30", "B-12"],
];

/**
 * UniMate, one of my projects, drawn as the four sheets it is made of. The code
 * and the table come from its source. Decorative: the text next to it says the same.
 */
export function AppStack({
  className = "",
  active,
  names,
  preload,
  ref,
}: {
  className?: string;
  active?: number;
  names?: boolean;
  preload?: boolean;
  ref?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div ref={ref} className={`stack ${className}`} data-active={active} aria-hidden="true">
      <div className="stack-scene">
        <div className="layer layer--data" style={style(0)}>
          <div className="layer-face">
            <table>
              <tbody>
                <tr>
                  {["courseId", "day", "start", "end", "room"].map((name) => (
                    <th key={name}>{name}</th>
                  ))}
                </tr>
                {rows.map((row, i) => (
                  <tr key={i} className={i === 1 ? "hit" : undefined}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="layer layer--security" style={style(1)}>
          <div className="layer-face">
            <pre>
              <i>{"// only your own records\n"}</i>
              {"where: {\n  id: courseId,\n  "}
              <b>userId</b>
              {",\n}\n\nif (!checkRateLimit(userId))"}
            </pre>
          </div>
        </div>
        <div className="layer layer--logic" style={style(2)}>
          <div className="layer-face">
            <pre>
              <b>function</b>
              {" doTimesOverlap(\n  start1, end1,\n  start2, end2\n) {\n  "}
              <b>const</b>
              {" s1 = timeToMinutes(start1);\n  "}
              <b>const</b>
              {" e1 = timeToMinutes(end1);\n  "}
              <i>{"…\n  "}</i>
              <b>return</b>
              {" s1 < e2 && s2 < e1;\n}"}
            </pre>
          </div>
        </div>
        <div className="layer layer--interface" style={style(3)}>
          <div className="layer-face">
            <Image src={screen} alt="" sizes="(min-width: 64rem) 40rem, 80vw" preload={preload} />
          </div>
        </div>
      </div>
      {names && (
        <ul className="stack-names">
          {layerNames.map((name, i) => (
            <li key={name} style={style(i)}>
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
