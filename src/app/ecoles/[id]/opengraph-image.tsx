import { ogCard, OG_SIZE } from "@/lib/og";
import { getSchool, schools } from "@/data/schools";

export const alt = "بطاقة المدرسة في مساري";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return schools.map((s) => ({ id: s.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const school = getSchool(id);
  const thresholds = Object.entries(school?.thresholds ?? {})
    .map(([stream, t]) => `${stream} ${t}`)
    .slice(0, 4)
    .join(" · ");
  return ogCard({
    kicker: "School guide",
    title: school?.fr ?? "Masari",
    subtitle: thresholds ? `Thresholds: ${thresholds}` : "Access, selection, duration and careers",
  });
}
