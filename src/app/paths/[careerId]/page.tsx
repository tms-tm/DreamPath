import { CAREERS } from "@/content/careers";
import { CareerDetailView } from "@/features/careers/CareerDetailView";

export function generateStaticParams() {
  return CAREERS.map((career) => ({ careerId: career.id }));
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ careerId: string }>;
}) {
  const { careerId } = await params;
  return <CareerDetailView careerId={careerId} />;
}
