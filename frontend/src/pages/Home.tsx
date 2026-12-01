import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CalendarDays, FileDown, HeartHandshake, MessageSquareHeart, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { IMAGES } from "@/lib/content";
import { useContent, useJadwal } from "@/lib/useContent";

const HERO_STATS = [
  { value: "3x", label: "Kebaktian Minggu" },
  { value: "10", label: "Komisi Pelayanan" },
  { value: "1", label: "Keluarga Besar" },
];

const LAYANAN_CARDS = [
  { to: "/pokok-doa", icon: HeartHandshake, title: "Pokok Doa", desc: "Sampaikan pergumulanmu — majelis dan jemaat berdoa untukmu.", bg: "bg-[#E5EDE5]", fg: "text-[#1E301E]" },
  { to: "/kritik-saran", icon: MessageSquareHeart, title: "Kritik & Saran", desc: "Suaramu berarti. Sampaikan aspirasi untuk gereja yang lebih baik.", bg: "bg-[#EADECF]", fg: "text-[#2B1E16]" },
  { to: "/formulir", icon: FileDown, title: "Formulir", desc: "Unduh formulir administrasi: baptisan, pernikahan, penatalayanan.", bg: "bg-[#F3EDE4]", fg: "text-[#2B1E16]" },
  { to: "/warta-jemaat", icon: Newspaper, title: "Warta Jemaat", desc: "Kabar mingguan jemaat — unduh dan baca di mana saja.", bg: "bg-[#E5EDE5]", fg: "text-[#1E301E]" },
];

function HeroLine({ text, index, accent }: { text: string; index: number; accent?: boolean }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className={`block ${accent ? "font-heading italic text-[#9EC49E]" : ""}`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 + index * 0.13, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Home() {
  const content = useContent();
  const jadwal = useJadwal();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div data-testid="home-page">
      <section ref={heroRef} className="relative overflow-hidden bg-[#231710] text-[#FBF8F4]">
        <div className="grain-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#5B7C5B]/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-24 pt-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-32 lg:pt-28">
          <motion.div className="flex flex-col justify-center lg:col-span-7" style={{ y: textY }}>
            <motion.p
              className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[#9EC49E]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              data-testid="hero-overline"
            >
              {content.hero_overline}
            </motion.p>
            <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl" data-testid="hero-title">
              {[content.hero_line1, content.hero_line2, content.hero_line3].map((line, i) => (
                <HeroLine key={line} text={line} index={i} accent={i === 2} />
              ))}
            </h1>
            <motion.p
              className="mt-6 max-w-xl text-base leading-relaxed text-[#CBB8A9] sm:text-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              data-testid="hero-description"
            >
              {content.hero_description}
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7
