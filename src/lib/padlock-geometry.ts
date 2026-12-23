// One drawing, used three ways: logo, favicon and the 3D padlock in the hero.
// Units are the SVG viewBox. The 3D scene uses the same numbers, so the canvas
// lands exactly on top of the SVG it replaces.
export const VIEW = { width: 100, height: 116 };
export const STROKE = 11;
export const PIVOT = { x: 34, y: 50 };
export const OPEN_ANGLE = 28; // degrees, turning on the left leg
export const DOT = { x: 50, y: 78, r: 7.5 };

export const SHACKLE = "M34 50V32a16 16 0 0 1 32 0v18";
export const LEFT_BRACE =
  "M38 50h-5q-11 0-11 11v7q0 10-10 10q10 0 10 10v7q0 11 11 11h5";
export const RIGHT_BRACE =
  "M62 50h5q11 0 11 11v7q0 10 10 10q-10 0-10 10v7q0 11-11 11h-5";
