import { PrepLabCardPage } from "@/features/prep-lab/prep-lab-card-page";

export default function EnCardPage({
  params,
}: {
  params: { id: string };
}) {
  return <PrepLabCardPage cardId={params.id} />;
}
