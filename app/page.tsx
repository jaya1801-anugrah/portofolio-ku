"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

type Project = {
  title: string;
  tag: string;
  year: string;
  desc: string;
  detail: string;
  tech: string[];
  link: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const EMAIL = "jayaanugrahpelita@gmail.com";

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  // Scroll Progress Bar halus di tepi atas layar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Pelacak posisi kursor untuk Spotlight Emerald (desktop)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Fungsi salin email + notifikasi toast
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const skills = [
    "Next.js",
    "React",
    "Tailwind CSS",
    "Laravel",
    "PHP",
    "Flutter",
    "Firebase",
    "UI/UX Design",
    "MS Office",
  ];

  const projects: Project[] = [
    {
      title: "SI-YANTEK PLN",
      tag: "Web Internal",
      year: "2026",
      desc: "Sistem pelaporan gangguan dan pemetaan gardu listrik berbasis web untuk operasional pelayanan.",
      detail:
        "Dibangun saat magang di PT PLN ULP Medan Kota untuk mempercepat pencatatan gangguan, mempermudah visualisasi lokasi gardu listrik, dan membantu koordinasi tim teknis lapangan secara lebih terstruktur.",
      tech: ["Web App", "Pemetaan", "Operasional"],
      link: "https://github.com/jaya1801-anugrah",
    },
    {
      title: "KasirGo Konter",
      tag: "Mobile & Cloud",
      year: "2026",
      desc: "Aplikasi kasir (POS) untuk konter pulsa dan aksesoris dengan sinkronisasi data real-time.",
      detail:
        "Aplikasi mobile untuk membantu pencatatan transaksi harian, manajemen stok aksesoris & pulsa, serta laporan penjualan otomatis yang tersimpan aman di cloud Firebase.",
      tech: ["Flutter", "Firebase", "POS"],
      link: "https://github.com/jaya1801-anugrah",
    },
  ];

  const experiences = [
    {
      period: "2026",
      role: "Teknisi Pelayanan (Magang)",
      place: "PT PLN ULP Medan Kota",
      desc: "Merawat perangkat komputer/printer, menyusun laporan operasional, serta membangun alat bantu web pelaporan gangguan dan pemetaan gardu.",
    },
    {
      period: "2023 — 2026",
      role: "D3 Manajemen Informatika",
      place: "Politeknik Negeri Medan",
      desc: "Fokus pada rekayasa perangkat lunak web & mobile, basis data, desain antarmuka UI/UX, dan sistem informasi bisnis.",
    },
  ];

  const navLinks = [
    { href: "#tentang", label: "Tentang" },
    { href: "#proyek", label: "Proyek" },
    { href: "#pengalaman", label: "Pengalaman" },
    { href: "#kontak", label: "Kontak" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden pb-16">
      {/* SCROLL PROGRESS BAR EMERALD */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-emerald-500 via-teal-300 to-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
      />

      {/* SPOTLIGHT KURSOR EMERALD (Desktop saja) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 hidden md:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.11), transparent 65%)`,
        }}
      />

      {/* SEMUA KONTEN DI ATAS SPOTLIGHT */}
      <div className="relative z-10">
        {/* 1. RESPONSIVE FLOATING NAVBAR */}
        <div className="sticky top-3 z-50 px-4 pt-3">
          <div className="mx-auto max-w-5xl">
            <header className="flex items-center justify-between rounded-full border border-white/10 bg-neutral-950/80 px-5 py-3 backdrop-blur-xl">
              <a
                href="#tentang"
                className="flex items-center gap-2 font-semibold tracking-tight text-white"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                <span>Jaya.dev</span>
              </a>

              {/* Menu Desktop */}
              <nav className="hidden md:flex items-center gap-1 text-sm">
                {navLinks.slice(0, 3).map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-full px-4 py-1.5 text-neutral-400 transition hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href="#kontak"
                  className="hidden md:inline-block rounded-full border border-emerald-500/30 bg-emerald-500/15 px-4 py-1.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/25"
                >
                  Hubungi
                </a>

                {/* Tombol Menu HP */}
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label="Buka menu"
                  className="flex md:hidden items-center justify-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white cursor-pointer"
                >
                  {mobileOpen ? "Tutup ✕" : "Menu ☰"}
                </button>
              </div>
            </header>

            {/* Drawer Menu HP */}
            <AnimatePresence>
              {mobileOpen && (
                <motion.nav
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="mt-2 flex flex-col gap-1 rounded-3xl border border-white/10 bg-neutral-950/95 p-3 backdrop-blur-xl shadow-2xl md:hidden"
                >
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-2xl px-4 py-3 text-sm font-medium text-neutral-200 transition active:bg-emerald-500/15 hover:bg-white/5 hover:text-emerald-300"
                    >
                      {link.label}
                    </a>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 2. HERO TERBUKA */}
        <section
          id="tentang"
          className="mx-auto max-w-5xl px-5 pt-10 pb-12 md:pt-16 md:pb-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center"
        >
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="md:col-span-7 space-y-6 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Tersedia untuk peluang kerja & kolaborasi
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1] text-white">
              Halo, saya{" "}
              <span className="text-emerald-400">Jaya Anugrah</span>.
              <br />
              Full-Stack Web & Mobile Developer.
            </h1>

            <p className="mx-auto md:mx-0 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-400">
              Lulusan Manajemen Informatika asal Medan yang fokus menciptakan
              aplikasi web, mobile, dan antarmuka UI/UX yang bersih, cepat,
              serta mudah digunakan.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
              <a
                href="#proyek"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200 active:scale-95"
              >
                Lihat Proyek →
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-neutral-200 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 active:scale-95 cursor-pointer"
              >
                {copied ? "Email Tersalin ✓" : "Salin Email"}
              </button>
            </div>
          </motion.div>

          {/* Foto Profil */}
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="md:col-span-5 mx-auto w-full max-w-[300px] md:max-w-none"
          >
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-900 shadow-2xl">
              <img
                src="/images/profil.jpg"
                alt="Foto profil Jaya Anugrah"
                className="h-full w-full object-cover object-top grayscale contrast-110 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[11px] font-medium uppercase tracking-widest text-emerald-400">
                  Medan, Indonesia
                </p>
                <p className="text-lg font-semibold text-white">
                  IT & Creative Developer
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. PITA MARQUEE SKILL BERJALAN */}
        <div className="border-y border-white/10 bg-neutral-950/60 py-4 overflow-hidden">
          <div className="animate-marquee gap-8">
            {[...skills, ...skills].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="flex items-center gap-8 whitespace-nowrap text-sm font-medium tracking-wide text-neutral-400"
              >
                <span className="transition hover:text-emerald-400">
                  {skill}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/50" />
              </span>
            ))}
          </div>
        </div>

        {/* 4. KARYA TERPILIH */}
        <section id="proyek" className="mx-auto max-w-5xl px-5 pt-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-emerald-400">
                Karya Terpilih
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Proyek Unggulan
              </h2>
            </div>
            <p className="text-xs text-neutral-500">
              Ketuk kartu untuk melihat detail proyek
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((project, idx) => (
              <motion.button
                key={project.title}
                type="button"
                onClick={() => setSelectedProject(project)}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="group text-left rounded-3xl border border-white/10 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-neutral-900/80 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                    {project.tag}
                  </span>
                  <span className="text-xs text-neutral-500">{project.year}</span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-white transition group-hover:text-emerald-300">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {project.desc}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/5 bg-white/5 px-2.5 py-0.5 text-[11px] text-neutral-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-emerald-400 transition group-hover:translate-x-1">
                    Detail →
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* 5. TIMELINE PENGALAMAN & PENDIDIKAN */}
        <section
          id="pengalaman"
          className="mx-auto max-w-5xl px-5 pt-16 space-y-8"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-emerald-400">
              Perjalanan
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Pengalaman & Pendidikan
            </h2>
          </div>

          <div className="relative space-y-8 border-l border-white/10 pl-6 sm:pl-8">
            {experiences.map((exp) => (
              <div key={exp.role} className="relative">
                <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-3 w-3 rounded-full border-2 border-neutral-950 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                <p className="text-xs font-medium text-emerald-400">
                  {exp.period}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {exp.role}
                </h3>
                <p className="text-sm text-neutral-300">{exp.place}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-400">
                  {exp.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. KONTAK */}
        <section id="kontak" className="mx-auto max-w-5xl px-5 pt-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/50 via-neutral-900/70 to-neutral-950 p-7 sm:p-10 text-center md:text-left">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Siap membangun sesuatu bersama?
              </h2>
              <p className="text-sm text-neutral-400">
                Terbuka untuk peluang kerja, magang lanjutan, maupun proyek web
                & aplikasi.
              </p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-medium text-neutral-950 transition hover:bg-emerald-400 active:scale-95 cursor-pointer"
              >
                {copied ? "Tersalin ✓" : "Salin Email"}
              </button>
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Kirim Email
              </a>
              <a
                href="https://github.com/jaya1801-anugrah"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-14 px-5 text-center text-xs text-neutral-500">
          © 2026 Jaya Anugrah — Dibangun dengan Next.js & Tailwind CSS.
        </footer>
      </div>

      {/* TOAST NOTIFIKASI SALIN EMAIL */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 flex items-center gap-2 rounded-full border border-emerald-500/40 bg-neutral-950/95 px-5 py-2.5 text-sm font-medium text-emerald-300 shadow-2xl backdrop-blur-xl"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Email tersalin ke clipboard ✓
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL DETAIL PROYEK */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-white/10 bg-neutral-950 p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-emerald-400">
                    {selectedProject.tag} • {selectedProject.year}
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-400 hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <p className="text-sm leading-relaxed text-neutral-300">
                {selectedProject.detail}
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-white/15 px-5 py-2 text-sm text-neutral-300 hover:bg-white/5 cursor-pointer"
                >
                  Tutup
                </button>
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-medium text-neutral-950 hover:bg-emerald-400"
                >
                  Lihat di GitHub ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}