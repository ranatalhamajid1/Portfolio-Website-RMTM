import { ogImage, ogSize } from "@/lib/og";

export const alt = "Blog by Talha Majid";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Blog", "Plain-English posts about web security, passwords and building safer apps.");
}
