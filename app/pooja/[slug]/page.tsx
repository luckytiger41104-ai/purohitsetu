import { notFound } from "next/navigation";
import PujaServicePageClient from "@/components/PujaServicePageClient";
import { getPujaBySlug, RAW_PUJA_LIST } from "@/data/pujas";

export function generateStaticParams() {
  return RAW_PUJA_LIST.map((puja) => ({
    slug: puja.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const puja = getPujaBySlug(slug);
  if (!puja) return { title: "Puja Not Found | PurohitSetu" };

  return {
    title: `${puja.name} in Bengaluru | PurohitSetu`,
    description: puja.desc,
  };
}

export default async function PujaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const puja = getPujaBySlug(slug);
  if (!puja) notFound();

  return <PujaServicePageClient puja={puja} />;
}