import { ogCard, OG_SIZE } from "@/lib/og";
import { careers, getCareer } from "@/data/careers";

export const alt = "بطاقة المهنة في مساري";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return careers.map((c) => ({ id: c.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const career = getCareer(id);
  return ogCard({
    kicker: "Career guide",
    title: career?.fr ?? "Masari",
    subtitle: "Tasks, qualities, study path and schools in Morocco",
  });
}
