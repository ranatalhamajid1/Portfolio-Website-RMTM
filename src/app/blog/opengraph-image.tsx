import { ogImage, ogSize } from "@/lib/og";

export const alt = "Blog by Talha Majid";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Writing", "about security", "Plain-English posts about web security, passwords and building safer apps.");
}
