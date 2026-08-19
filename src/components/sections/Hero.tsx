"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Users, TreePine } from "lucide-react";
import Container from "../ui/Container";
import WeatherWidget from "../ui/WeatherWidget";
import type { Identitas } from "@/lib/db/profil";

export default function Hero({ identitas }: { identitas: Identitas }) {
  return (
    <section className="relative overflow-hidden bg-primary-950">
      {identitas.heroImageUrl && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={identitas.heroImageUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/85 via-primary-950/75 to-primary-950" />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-30" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary-600/30 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, -25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <Container className="relative flex flex-col items-center pb-24 pt-28 text-center sm:pb-32 sm:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-300 backdrop-blur">
            <MapPin className="h-3.5 w-3.5" />
            {identitas.kecamatan}, {identitas.kabupaten}, {identitas.provinsi}
          </span>
          <WeatherWidget />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display mt-7 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl"
        >
          Selamat Datang di{" "}
          <span className="relative italic text-accent-300">
            Desa Waliwis
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-primary-100/80 sm:text-lg"
        >
          Desa dengan sejarah panjang di antara hamparan sawah dan rawa — kini
          melangkah maju membangun pelayanan yang transparan, warga yang
          sejahtera, dan masa depan yang berkelanjutan.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/profil"
            className="group inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3.5 text-sm font-semibold text-primary-950 shadow-lg shadow-accent-500/20 transition-all hover:bg-accent-400 hover:shadow-xl"
          >
            Kenali Desa Kami
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/data-desa"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10"
          >
            Lihat Data Desa
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            { icon: Users, label: "Penduduk", value: identitas.jumlahPenduduk.toLocaleString("id-ID") },
            { icon: TreePine, label: "Luas Wilayah", value: `${identitas.luasWilayahHa} Ha` },
            { icon: MapPin, label: "Kampung", value: identitas.jumlahKampung },
            { icon: Users, label: "RW / RT", value: `${identitas.jumlahRW} / ${identitas.jumlahRT}` },
          ].map((item, i) => (
            <div
              key={item.label}
              className="animate-float-slow rounded-2xl border border-white/10 bg-white/5 p-4 text-left backdrop-blur"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <item.icon className="h-4 w-4 text-accent-300" />
              <p className="font-display mt-2 text-xl font-semibold text-white">
                {item.value}
              </p>
              <p className="text-xs text-primary-200/70">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>

      <div className="relative h-16 sm:h-24">
        <svg
          className="absolute bottom-0 h-full w-full text-background"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,40 C240,90 480,0 720,30 C960,60 1200,100 1440,50 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  );
}
