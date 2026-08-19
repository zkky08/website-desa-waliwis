import Link from "next/link";
import { ArrowRight, MessageCircleHeart } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

export default function CTABanner() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950 px-8 py-14 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute inset-0 bg-grain opacity-20" />
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <MessageCircleHeart className="mx-auto h-10 w-10 text-accent-300" />
              <h2 className="font-display mx-auto mt-5 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
                Punya aspirasi atau butuh layanan desa?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-primary-100/80 sm:text-base">
                Kami terbuka untuk mendengar masukan warga dan siap membantu
                keperluan administrasi maupun informasi seputar Desa Waliwis.
              </p>
              <Link
                href="/kontak"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent-500 px-7 py-3.5 text-sm font-semibold text-primary-950 shadow-lg shadow-accent-500/20 transition-all hover:bg-accent-400"
              >
                Hubungi Kantor Desa
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
