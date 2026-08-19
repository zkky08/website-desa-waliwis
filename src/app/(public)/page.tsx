import Hero from "@/components/sections/Hero";
import QuickStats from "@/components/sections/QuickStats";
import TentangDesa from "@/components/sections/TentangDesa";
import AgendaPreview from "@/components/sections/AgendaPreview";
import PotensiPreview from "@/components/sections/PotensiPreview";
import BeritaPreview from "@/components/sections/BeritaPreview";
import GaleriPreview from "@/components/sections/GaleriPreview";
import CTABanner from "@/components/sections/CTABanner";
import { getIdentitas, DEFAULT_IDENTITAS } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export default async function Home() {
  const identitas = (await safe(() => getIdentitas(), null)) ?? DEFAULT_IDENTITAS;

  return (
    <>
      <Hero identitas={identitas} />
      <QuickStats />
      <TentangDesa />
      <AgendaPreview />
      <PotensiPreview />
      <BeritaPreview />
      <GaleriPreview />
      <CTABanner />
    </>
  );
}
