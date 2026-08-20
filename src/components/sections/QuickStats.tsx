import { Users, Landmark, Trees, Home } from "lucide-react";
import Container from "../ui/Container";
import StatCard from "../ui/StatCard";
import { getIdentitas, DEFAULT_IDENTITAS } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export default async function QuickStats() {
  const identitas = (await safe(() => getIdentitas(), null)) ?? DEFAULT_IDENTITAS;

  return (
    <section className="-mt-6 pb-28 sm:-mt-10 sm:pb-32">
      <Container>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          <StatCard icon={Users} value={identitas.jumlahPenduduk} label="Jumlah Penduduk (Jiwa)" delay={0} />
          <StatCard icon={Home} value={identitas.jumlahKK} label="Kepala Keluarga" delay={0.08} />
          <StatCard icon={Trees} value={identitas.luasWilayahHa} suffix=" Ha" label="Luas Wilayah" delay={0.16} />
          <StatCard icon={Landmark} value={identitas.jumlahRW} suffix={` RW / ${identitas.jumlahRT} RT`} label="Pembagian Wilayah" delay={0.24} />
        </div>
      </Container>
    </section>
  );
}
