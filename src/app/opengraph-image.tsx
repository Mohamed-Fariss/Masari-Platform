import { ogCard, OG_SIZE } from "@/lib/og";

export const alt = "مساري: منصة التوجيه بعد البكالوريا بالمغرب";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Orientation post-bac · Maroc",
    title: "Find your path after the bac",
    subtitle: "Interest test · admission simulator · 25 schools · careers",
  });
}
