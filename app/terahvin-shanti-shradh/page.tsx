import { notFound } from "next/navigation";
import PujaServicePageClient from "@/components/PujaServicePageClient";
import { getPujaBySlug } from "@/data/pujas";

export default function Page() {
  const puja = getPujaBySlug("terahvin-shanti-shradh");
  if (!puja) notFound();
  return <PujaServicePageClient puja={puja} />;
}