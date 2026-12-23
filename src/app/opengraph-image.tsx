import { ogImage, ogSize } from "@/lib/og";

export const alt = "Talha Majid, full-stack developer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage(
    "Good on the surface,",
    "solid underneath.",
    "Talha Majid, full-stack developer. From the first screen to the database.",
  );
}
