import { ogImage, ogSize } from "@/lib/og";

export const alt = "Talha Majid, full-stack developer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage(
    "Web apps that work, and stay secure.",
    "Talha Majid, full-stack developer. React, Next.js and Node.js.",
  );
}
