"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  ShieldCheck,
  Glasses,
  Award,
  Users,
  ExternalLink,
  Mail,
  Globe,
  Terminal,
  Sparkles,
  FolderGit2,
  GraduationCap,
  CheckCircle2,
  Calendar,
  MapPin,
  MessageCircle,
} from "lucide-react";
import Navbar from "./components/Navbar";
import Marquee from "./components/Marquee";
import SpotlightCard from "./components/SpotlightCard";
function Github({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

function Linkedin({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function Instagram({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function MutmaPortfolioPage() {
  const courses = [
    // 20261 (Semester 5)
    { code: "20261", name: "Artificial Intelligence", status: "Sem 5", category: "AI & Data" },
    { code: "20261", name: "Big Data", status: "Sem 5", category: "AI & Data" },
    { code: "20261", name: "Virtual & Augmented Reality", status: "Sem 5", category: "AR/VR" },
    { code: "20261", name: "3D Design", status: "Sem 5", category: "AR/VR" },
    { code: "20261", name: "Computer Graphics", status: "Sem 5", category: "Graphics" },
    { code: "20261", name: "Cyber Security", status: "Sem 5", category: "Security" },
    { code: "20261", name: "Academic Writing", status: "Sem 5", category: "General" },

    // 20252 (Semester 4)
    { code: "20252", name: "Mobile Application Development", status: "Sem 4", category: "App Dev" },
    { code: "20252", name: "Software Engineering", status: "Sem 4", category: "App Dev" },
    { code: "20252", name: "Computer Networks", status: "Sem 4", category: "Network" },
    { code: "20252", name: "Statistics & Probability", status: "Sem 4", category: "AI & Data" },
    { code: "20252", name: "Entrepreneurship Global Innovation", status: "Sem 4", category: "Business" },
    { code: "20252", name: "Indonesian", status: "Sem 4", category: "General" },

    // 20251 (Semester 3)
    { code: "20251", name: "Web Development", status: "Sem 3", category: "App Dev" },
    { code: "20251", name: "Visual Programming", status: "Sem 3", category: "App Dev" },
    { code: "20251", name: "Operating System", status: "Sem 3", category: "System" },
    { code: "20251", name: "Discrete Mathematics", status: "Sem 3", category: "Math" },
    { code: "20251", name: "Ethics For The Information Age", status: "Sem 3", category: "General" },
    { code: "20251", name: "Civics", status: "Sem 3", category: "General" },

    // 20242 (Semester 2)
    { code: "20242", name: "Web Programming", status: "Sem 2", category: "App Dev" },
    { code: "20242", name: "Object-Oriented Programming", status: "Sem 2", category: "Core" },
    { code: "20242", name: "Database", status: "Sem 2", category: "Data" },
    { code: "20242", name: "Calculus", status: "Sem 2", category: "Math" },
    { code: "20242", name: "Becoming Indonesia", status: "Sem 2", category: "General" },
    { code: "20242", name: "Pancasila", status: "Sem 2", category: "General" },

    // 20241 (Semester 1)
    { code: "20241", name: "Algorithm & Programming", status: "Sem 1", category: "Core" },
    { code: "20241", name: "Computer Organization and Architecture", status: "Sem 1", category: "System" },
    { code: "20241", name: "Introduction to Information & Communication Technology", status: "Sem 1", category: "Core" },
    { code: "20241", name: "Linear Algebra", status: "Sem 1", category: "Math" },
    { code: "20241", name: "Entrepreneurship Essentials", status: "Sem 1", category: "Business" },
    { code: "20241", name: "Religion", status: "Sem 1", category: "General" },
  ];

  const projects = [
    {
      tag: "Enterprise Dashboard & Analytics",
      status: "Live Production",
      title: "Dashboard Penjualan Konter & Analisis Data",
      desc: "Sistem web terpusat yang mengintegrasikan pencatatan transaksi langsung dari aplikasi kasir dan laporan WhatsApp cabang secara otomatis, dilengkapi modul analisis tren penjualan.",
      highlights: [
        "Sinkronisasi transaksi multi-sumber (Aplikasi & WhatsApp Cabang)",
        "Visualisasi grafik omzet, produk terlaris & performa cabang real-time",
        "Rekap laporan penjualan otomatis berbasis web",
      ],
      tech: "Web Dashboard • Data Analytics • WhatsApp Integration",
      image: "/projects/dashboard.jpg",
      gallery: [
        "/projects/dashboard.jpg",
        "/projects/analisis-slide-1.png",
        "/projects/analisis-slide-2.png",
      ],
      link: "#",
    },
    {
      tag: "WhatsApp Automation #1",
      status: "Active Running",
      title: "Sistem Auto-Reply WhatsApp Operasional",
      desc: "Bot otomatisasi layanan pesan WhatsApp Toko Baju yang aktif berjalan untuk merespons pertanyaan pelanggan, format pemesanan, dan informasi layanan secara instan 24/7.",
      highlights: [
        "Balasan otomatis cerdas berbasis kata kunci & alur menu",
        "Mengurangi waktu tunggu respons pelanggan secara signifikan",
        "Berjalan stabil untuk operasional harian",
      ],
      tech: "Node.js / Python • WhatsApp API • Automation",
      image: "/projects/waautoreplay1.jpg",
      gallery: ["/projects/waautoreplay1.jpg"],
      link: "#",
    },
    {
      tag: "WhatsApp Automation #2",
      status: "Active Running",
      title: "Sistem Auto-Reply WhatsApp Cabang & Transaksi",
      desc: "Bot otomatisasi layanan pesan WhatsApp Toko Konter yang aktif berjalan untuk merespons pertanyaan pelanggan, format pemesanan, dan informasi layanan secara instan 24/7.",
      highlights: [
        "Parsing format pesan transaksi masuk dari cabang",
        "Validasi otomatis & penerusan data ke database/dashboard",
        "Notifikasi balasan instan sebagai bukti pencatatan",
      ],
      tech: "WhatsApp Bot • Webhook • Database Sync",
      image: "/projects/waautoreplay2.png",
      gallery: ["/projects/waautoreplay2.png"],
      link: "#",
    },
   {
      tag: "Web & Digital Platform",
      status: "Completed",
      title: "SincMe.id",
      desc: "Pengembangan platform aplikasi digital SincMe.id...",
      highlights: [
        "Desain antarmuka responsif di perangkat desktop maupun mobile",
        "Arsitektur komponen frontend yang cepat dan terstruktur",
      ],
      tech: "React • Tailwind CSS • Web Dev",
      image: "/projects/SinceMe.id.jpg",
      gallery: ["/projects/SinceMe.id.jpg"],
      link: "https://github.com/username-kamu/sincme", // <--- GANTI "#" DENGAN LINK GITHUB DI SINI
    },
    {
      tag: "EdTech Application",
      status: "Completed",
      title: "Aplikasi Belajar",
      desc: "Aplikasi pembelajaran interaktif yang dirancang untuk membantu pengguna mengakses materi edukasi secara terstruktur dan mudah dipahami.",
      highlights: [
        "Manajemen modul materi & latihan soal terstruktur",
        "Antarmuka ramah pengguna untuk pengalaman belajar mandiri",
      ],
      tech: "Laravel / React • MySQL • Tailwind",
      image: "/projects/BelajarTani.jpg",
      gallery: ["/projects/BelajarTani.jpg"],
      link: "#",
    },
    {
      tag: "Food & Service App",
      status: "Completed",
      title: "Quick Meal",
      desc: "Aplikasi pemesanan dan manajemen makanan cepat saji berbasis digital yang menyederhanakan alur transaksi dan pemilihan menu.",
      highlights: [
        "Katalog menu interaktif dengan keranjang pesanan cepat",
        "Alur checkout & manajemen pesanan yang ringkas",
      ],
      tech: "Web / Mobile Dev • MySQL",
      image: "/projects/quickmeal.jpg",
      gallery: ["/projects/quickmeal.jpg"],
      link: "#",
    },
  ];

  const experiences = [
    {
      title: "Event Duta Kampus UC Makassar",
      role: "Marketing Communication",
      place: "Universitas Ciputra Makassar",
      date: "29 November 2025",
      desc: "Merancang dan mengeksekusi strategi pemasaran untuk acara, membuat konten promosi yang menarik, serta berkolaborasi dengan tim untuk memastikan kesuksesan acara kampus.",
      photos: ["/experiences/duta1.jpg", "/experiences/duta2.jpg"],
    },
    {
      title: "Hero Run",
      role: "Liaison Officer",
      place: "Universitas Ciputra Makassar",
      date: "03 November 2025",
      desc: "Memastikan kebutuhan tamu terpenuhi dan menjadi penghubung utama bagi tamu, serta berkomunikasi langsung dengan divisi keamanan dan event.",
      photos: ["/experiences/herorun1.jpg", "/experiences/herorun2.jpg"],
    },
    {
      title: "National Programming and Logic Competition",
      role: "Liaison Officer",
      place: "Universitas Ciputra Makassar",
      date: "18 Januari 2025",
      desc: "Memberikan instruksi perlombaan ke setiap peserta dan memastikan semua persyaratan terpenuhi, menjaga serta mengawasi ketertiban selama perlombaan berlangsung, serta berkoordinasi dengan tim keamanan agar acara berjalan lancar dan aman.",
      photos: ["/experiences/nplc1.jpg", "/experiences/nplc2.jpg"],
    },
    {
      title: "Organisasi Bahine Maelok",
      role: "Anggota Aktif",
      place: "Universitas Ciputra Makassar",
      date: "2024 – 2025",
      desc: "Berpartisipasi aktif dalam program kerja organisasi dan kolaborasi kegiatan kemahasiswaan di lingkungan Universitas Ciputra Makassar.",
      photos: ["/experiences/bahine1.jpg", "/experiences/bahine2.jpg"],
    },
    {
      title: "Performance Tari",
      role: "Anggota Tari",
      place: "Universitas Ciputra Makassar",
      date: "2025",
      desc: "Berperan sebagai anggota tim pertunjukan seni tari dalam kegiatan dan acara resmi kampus Universitas Ciputra Makassar.",
      photos: ["/experiences/tari.jpg", "/experiences/tari2.jpg"],
    },
    {
      title: "Volunteer Syabab",
      role: "Divisi Keamanan",
      place: "Ballroom Hotel Claro Makassar",
      date: "2024",
      desc: "Memeriksa tiket, tanda pengenal, dan barang bawaan; mengatur penempatan peserta, panitia, dan tamu VIP; serta memastikan seluruh peserta meninggalkan lokasi dengan tertib dan aman.",
      photos: ["/experiences/syabab1.jpg", "/experiences/syabab2.jpg"],
    },
  ];
  const certificates = [
    {
      title: "Belajar Dasar AI (Artificial Intelligence)",
      issuer: "Dicoding Indonesia", // Ubah sesuai nama lembaga penerbit sertifikat Anda
      year: "2025", // Sesuaikan dengan tahun terbit di sertifikat
      credentialId: "Verified Certificate",
      desc: "Mempelajari konsep fundamental Artificial Intelligence, Machine Learning, Deep Learning, serta penerapannya dalam pemecahan masalah nyata.",
      image: "/certificates/belajar-dasar-ai.png",
    },
  ];
  const [activeTab, setActiveTab] = useState("Home");
  const [selectedPeriod, setSelectedPeriod] = useState("All");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedExpPhoto, setSelectedExpPhoto] = useState<{ src: string; title: string } | null>(null);
  const [selectedCert, setSelectedCert] = useState<(typeof certificates)[0] | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    topic: "AI & Big Data Analytics",
    message: "",
  });

  const myEmail = "sitimutmainnah@student.ciputra.ac.id"; // Ganti dengan Gmail Anda
  const myWhatsApp = "628875490110"; // Ganti dengan nomor WA Anda (format 628...)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(myEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo Siti Mutmainnah, saya *${contactForm.name || "Pengunjung Portofolio"}*.%0A%0ATertarik berdiskusi mengenai: *${contactForm.topic}*%0A%0APesan:%0A${contactForm.message}`;
    window.open(`https://wa.me/${myWhatsApp}?text=${text}`, "_blank");
  };

  return (
    <div className="relative min-h-screen bg-[#07090f] text-neutral-100 flex flex-col justify-between overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      {/* Background Cyber Grid & Ambient AI Glow */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 h-[420px] w-[700px] rounded-full bg-indigo-600/20 blur-[130px]" />
        <div className="absolute bottom-[-10%] right-[-5%] h-[350px] w-[500px] rounded-full bg-cyan-500/15 blur-[120px]" />
      </div>

      {/* Navigasi Kapsul */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Konten Utama */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-8">
        <AnimatePresence mode="wait">
          {/* ================= 1. HOME (3-LAYER CINEMATIC REVEAL) ================= */}
          {activeTab === "Home" && (
            <motion.section
              key="Home"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="relative flex w-full flex-col items-center justify-center text-center py-2"
            >
              {/* Badge Status AI */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-[11px] sm:text-xs font-mono text-cyan-300"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>INFORMATICS • ARTIFICIAL INTELLIGENCE SPECIALIST</span>
              </motion.div>

              {/* Tahun / Angkatan */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="w-full max-w-4xl text-left px-2"
              >
                <span className="font-mono text-sm sm:text-xl text-neutral-400">
                  2024 — PRESENT
                </span>
              </motion.div>

              {/* AREA 3 LAPISAN */}
              <div className="relative flex items-center justify-center w-full max-w-5xl h-[310px] sm:h-[430px] my-1 overflow-visible">
                {/* LAPISAN 1 (BELAKANG) */}
                <motion.h1
                  initial={{ x: -180, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.75, ease: "easeOut" }}
                  className="pointer-events-none absolute z-0 select-none bg-gradient-to-b from-white via-neutral-300 to-neutral-600 bg-clip-text text-[15.5vw] sm:text-[138px] font-black tracking-tighter text-transparent leading-none"
                >
                  PORTFOLIO
                </motion.h1>

                {/* LAPISAN 2 (TENGAH) */}
                <motion.img
                  src="/fotobg.png"
                  alt="Siti Mutmainnah"
                  initial={{ x: 500, scale: 0.4, opacity: 0 }}
                  animate={{ x: 1, scale: 1.2, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
                  style={{
                    WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                    maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                  }}
                  className="relative z-10 h-[310px] sm:h-[435px] w-auto object-contain drop-shadow-[0_18px_40px_rgba(34,211,238,0.28)]"
                />

                {/* LAPISAN 3 (PALING DEPAN) */}
                <motion.div
                  initial={{ x: 500, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.9, ease: "easeOut" }}
                  className="pointer-events-none absolute z-20 flex flex-col items-end select-none"
                >
                  <h1
                    style={{
                      WebkitTextStroke: "2px rgba(255, 255, 255, 0.85)",
                      color: "transparent",
                    }}
                    className="text-[15.5vw] sm:text-[138px] font-black tracking-tighter leading-none drop-shadow-[0_0_12px_rgba(34,211,238,0.4)]"
                  >
                    PORTFOLIO
                  </h1>
                  <motion.p
                    initial={{ y: 35, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.35, ease: "easeOut" }}
                    className="mt-1 pr-1 font-mono text-sm sm:text-xl font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
                  >
                    Siti Mutmainnah
                  </motion.p>
                </motion.div>
              </div>

              {/* Keterangan Kampus */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="w-full max-w-4xl flex flex-col sm:flex-row justify-between items-center gap-1 mt-2 px-2"
              >
                <span className="font-mono text-sm sm:text-lg font-medium text-neutral-300">
                  Universitas Ciputra Makassar • Semester 5
                </span>
              </motion.div>
            </motion.section>
          )}

          {/* ================= 2. ABOUT ME (EDITORIAL SPLIT LAYOUT) ================= */}
          {activeTab === "About Me" && (
            <motion.section
              key="About Me"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="relative w-full max-w-5xl rounded-3xl border border-white/10 bg-neutral-900/50 backdrop-blur-md overflow-hidden px-6 pt-8 pb-0 sm:px-10 sm:pt-10 sm:pb-0"
            >
              {/* Watermark Foto Samar di Latar Belakang Kanan */}
              <img
                src="/fotobg.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-6 bottom-0 h-[90%] w-auto object-contain opacity-[0.07] grayscale select-none"
              />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-end gap-8">
                {/* KOLOM KIRI */}
                <div className="md:col-span-5 relative flex flex-col items-center justify-end self-stretch min-h-[380px] sm:min-h-[460px]">
                  <div className="absolute -top-8 sm:-top-10 right-2 sm:right-4 z-0 rounded-b-2xl bg-neutral-100/95 px-6 pt-8 pb-5 shadow-xl">
                    <span className="block font-serif text-2xl sm:text-3xl font-bold tracking-wide text-neutral-900 leading-tight">
                      About
                    </span>
                    <span className="block pl-8 font-serif text-2xl sm:text-3xl font-bold tracking-wide text-cyan-700 leading-tight">
                      Me
                    </span>
                  </div>

                  <motion.img
                    src="/fotobg.png"
                    alt="Siti Mutmainnah"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 h-[370px] sm:h-[465px] w-auto object-contain object-bottom drop-shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
                  />
                </div>

                {/* KOLOM KANAN */}
                <div className="md:col-span-7 space-y-5 pb-8 sm:pb-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-cyan-300">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>mutma@uc-makassar:~$ whoami</span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                    Hi, I&apos;m <span className="text-cyan-400">Siti Mutmainnah</span>
                  </h2>

                  <p className="text-justify text-sm sm:text-[15px] leading-relaxed text-neutral-300">
                    Mahasiswi aktif jurusan Informatika dengan spesialisasi{" "}
                    <strong className="text-white">Artificial Intelligence (AI)</strong> di{" "}
                    <strong className="text-cyan-300">Universitas Ciputra Makassar</strong> (2024 – Sekarang). Menguasai pengolahan{" "}
                    <em className="text-neutral-200">big data</em> menggunakan Python, R, PySpark, dan Hadoop, pengembangan aplikasi web dan{" "}
                    <em className="text-neutral-200">mobile</em> modern (React, Laravel, Flutter, dan Tailwind CSS), pengembangan AR/VR berbasis Unity, serta dasar-dasar keamanan siber dan jaringan komputer. Berpengalaman membangun berbagai proyek nyata mulai dari platform web, aplikasi edukasi dan layanan,{" "}
                    <em className="text-neutral-200">dashboard</em> analisis data, hingga sistem otomatisasi{" "}
                    <strong className="text-white">auto-reply WhatsApp</strong>. Aktif berkontribusi dalam berbagai kegiatan organisasi dan kepanitiaan skala kampus maupun nasional dengan kemampuan komunikasi, koordinasi tim, dan pemecahan masalah yang adaptif.
                  </p>

                  {/* 4 Kartu Statistik Ringkas */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {[
                      { label: "Semester", value: "5th" },
                      { label: "Mata Kuliah", value: "31 Courses" },
                      { label: "Projek Utama", value: "6 Systems" },
                      { label: "Organisasi/Event", value: "6 Roles" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-white/10 bg-white/5 p-3 text-center"
                      >
                        <div className="text-base sm:text-lg font-black text-cyan-400">{stat.value}</div>
                        <div className="text-[11px] font-mono text-neutral-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* ================= 3. COURSEWORK & ACADEMIC ================= */}
          {activeTab === "Coursework" && (
            <motion.section
              key="Coursework"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5 text-cyan-400">
                    <GraduationCap className="h-7 w-7" />
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      ACADEMIC & COURSEWORK
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-neutral-400 mt-1">
                    Mata Kuliah yang Telah Dipelajari (2024 – Sekarang) • Universitas Ciputra Makassar
                  </p>
                </div>

                <span className="self-start sm:self-auto rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-mono font-semibold text-cyan-300">
                  31 Courses • 2024 – Present
                </span>
              </div>

              {/* Tombol Filter Tahun / Semester */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: "All", label: "Semua (31 MK)" },
                  { id: "2026", label: "2026 • Semester 5 (AI & AR/VR)" },
                  { id: "2025", label: "2025 • Semester 3–4 (Software & Network)" },
                  { id: "2024", label: "2024 • Semester 1–2 (Core & Math)" },
                ].map((period) => (
                  <button
                    key={period.id}
                    onClick={() => setSelectedPeriod(period.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-mono transition ${
                      selectedPeriod === period.id
                        ? "bg-cyan-400 text-neutral-950 font-bold shadow-[0_0_15px_rgba(34,211,238,0.35)]"
                        : "border border-white/10 bg-white/5 text-neutral-300 hover:border-cyan-500/40 hover:text-white"
                    }`}
                  >
                    {period.label}
                  </button>
                ))}
              </div>

              {/* Grid Daftar Mata Kuliah */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[52vh] overflow-y-auto pr-2 [scrollbar-width:thin] [scrollbar-color:#22d3ee40_transparent]">
                {courses
                  .filter((course) =>
                    selectedPeriod === "All" ? true : course.code.startsWith(selectedPeriod)
                  )
                  .map((course) => {
                    const yearLabel = course.code.startsWith("2026")
                      ? `2026 • ${course.status}`
                      : course.code.startsWith("2025")
                      ? `2025 • ${course.status}`
                      : `2024 • ${course.status}`;

                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25 }}
                        key={course.name}
                        className="group flex items-center justify-between rounded-xl border border-white/10 bg-neutral-900/75 p-3.5 hover:border-cyan-500/40 hover:bg-neutral-900 transition"
                      >
                        <div className="space-y-1 pr-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-neutral-400">
                              {yearLabel}
                            </span>
                            <span className="rounded bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.5 text-[10px] font-mono text-cyan-300">
                              {course.category}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-neutral-100 group-hover:text-cyan-300 transition">
                            {course.name}
                          </p>
                        </div>

                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                          <CheckCircle2 className="h-4 w-4" />
                        </span>
                      </motion.div>
                    );
                  })}
              </div>
            </motion.section>
          )}

          {/* ================= 4. TECH STACK ================= */}
          {activeTab === "Tech Stack" && (
            <motion.section
              key="Tech Stack"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-5xl space-y-6"
            >
              <div className="text-center space-y-1.5">
                <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-mono text-cyan-300">
                  TECHNICAL ARSENAL • 2024 – PRESENT
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  CORE COMPETENCIES & TECH STACK
                </h2>
                <p className="text-xs font-mono text-neutral-400">
                  Teknologi, Bahasa Pemrograman, Framework & Tools yang Dikuasai
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  {
                    icon: BrainCircuit,
                    title: "Artificial Intelligence & Big Data",
                    subtitle: "Pemodelan cerdas, analisis statistik & pengolahan data skala besar",
                    iconBg: "bg-cyan-500/15 border-cyan-500/30 text-cyan-400",
                    badgeStyle: "border-cyan-500/20 bg-cyan-500/5 text-cyan-200 hover:border-cyan-400/50",
                    skills: [
                      "Python",
                      "R Programming",
                      "PySpark",
                      "Hadoop",
                      "Machine Learning",
                      "Deep Learning",
                      "Data Visualization",
                    ],
                  },
                  {
                    icon: Code2,
                    title: "Web, Mobile & Automation Dev",
                    subtitle: "Pengembangan antarmuka modern, aplikasi lintas platform & bot otomatis",
                    iconBg: "bg-indigo-500/15 border-indigo-500/30 text-indigo-400",
                    badgeStyle: "border-indigo-500/20 bg-indigo-500/5 text-indigo-200 hover:border-indigo-400/50",
                    skills: [
                      "React",
                      "Next.js",
                      "Laravel",
                      "Flutter",
                      "Tailwind CSS",
                      "WhatsApp Auto-Reply Bot",
                      "REST API & Git",
                    ],
                  },
                  {
                    icon: Glasses,
                    title: "AR / VR & 3D Interactive",
                    subtitle: "Pengembangan pengalaman imersif, pemodelan 3D & grafika komputer",
                    iconBg: "bg-fuchsia-500/15 border-fuchsia-500/30 text-fuchsia-400",
                    badgeStyle: "border-fuchsia-500/20 bg-fuchsia-500/5 text-fuchsia-200 hover:border-fuchsia-400/50",
                    skills: [
                      "Unity Engine",
                      "Virtual Reality (VR)",
                      "Augmented Reality (AR)",
                      "3D Design",
                      "Computer Graphics",
                      "Visual Programming",
                    ],
                  },
                  {
                    icon: ShieldCheck,
                    title: "Database, Network & Cyber Security",
                    subtitle: "Perancangan basis data, infrastruktur jaringan & keamanan informasi",
                    iconBg: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
                    badgeStyle: "border-emerald-500/20 bg-emerald-500/5 text-emerald-200 hover:border-emerald-400/50",
                    skills: [
                      "MySQL",
                      "Database Architecture",
                      "Computer Networks",
                      "Cyber Security",
                      "Operating Systems",
                      "OOP & Algorithms",
                    ],
                  },
                ].map((pillar) => (
                  <SpotlightCard key={pillar.title} className="flex flex-col justify-between space-y-4 p-6">
                    <div className="flex items-start gap-3.5">
                      <div className={`rounded-xl border p-2.5 shrink-0 ${pillar.iconBg}`}>
                        <pillar.icon className="h-6 w-6" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                     {pillar.skills.map((s) => (
                        <span
                          key={s}
                          className={`rounded-lg border px-3 py-1 text-xs font-mono transition ${pillar.badgeStyle}`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </motion.section>
          )}

          {/* ================= 5. PROJECTS (WITH DOCUMENTATION & SLIDE GALLERY) ================= */}
          {activeTab === "Projects" && (
            <motion.section
              key="Projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2.5 text-cyan-400">
                    <FolderGit2 className="h-7 w-7" />
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      FEATURED PROJECTS & DOCUMENTATION
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-neutral-400 mt-1">
                    3 Aplikasi Utama • Dashboard Penjualan & Analisis Data • 2 Sistem WhatsApp Auto-Reply
                  </p>
                </div>

                <span className="self-start sm:self-auto rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono text-cyan-300">
                  {projects.length} Documented Systems
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[58vh] overflow-y-auto pr-2 [scrollbar-width:thin] [scrollbar-color:#22d3ee40_transparent]">
                {projects.map((proj, idx) => (
                  <SpotlightCard
                    key={idx}
                    className="group flex flex-col justify-between overflow-hidden p-0"
                  >
                    <div
                      onClick={() => {
                        setSelectedProject(proj);
                        setActiveSlide(0);
                      }}
                      className="relative h-40 w-full cursor-pointer overflow-hidden border-b border-white/10 bg-gradient-to-br from-cyan-950/60 via-neutral-900 to-indigo-950/60"
                    >
                      <img
                        src={proj.image}
                        alt={`Dokumentasi ${proj.title}`}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="relative z-10 h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                      />

                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-0">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400/70">
                          Project Documentation
                        </span>
                        <span className="mt-1 text-xs font-semibold text-neutral-400">
                          {proj.title}
                        </span>
                      </div>

                      <span
                        className={`absolute top-2.5 right-2.5 z-20 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold backdrop-blur-md ${
                          proj.status === "Active Running" || proj.status === "Live Production"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                        }`}
                      >
                        ● {proj.status}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                      <div className="space-y-1.5">
                        <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                          {proj.tag}
                        </span>
                        <h3 className="text-base font-bold text-white leading-snug">
                          {proj.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-neutral-400 line-clamp-3">
                          {proj.desc}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono text-indigo-300 truncate">
                          {proj.tech}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedProject(proj);
                            setActiveSlide(0);
                          }}
                          className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:border-cyan-400/50 hover:text-cyan-300 transition"
                        >
                          <span>Dokumentasi</span>
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>

              {/* MODAL POPUP DOKUMENTASI & GALERI SLIDE CANVA */}
              <AnimatePresence>
                {selectedProject && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedProject(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                  >
                    <motion.div
                      initial={{ scale: 0.92, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.92, opacity: 0 }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-cyan-500/30 bg-[#0b0f19] shadow-2xl"
                    >
                      <div className="relative h-56 sm:h-72 w-full bg-neutral-900 border-b border-white/10 flex items-center justify-center overflow-hidden">
                        <img
                          src={
                            selectedProject.gallery && selectedProject.gallery.length > 0
                              ? selectedProject.gallery[activeSlide]
                              : selectedProject.image
                          }
                          alt={selectedProject.title}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="h-full w-full object-contain"
                        />
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="absolute top-3 right-3 rounded-full bg-black/75 border border-white/15 px-3 py-1 text-xs font-mono text-white hover:bg-cyan-500 hover:text-black transition"
                        >
                          ✕ Tutup
                        </button>
                      </div>

                      {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                        <div className="flex flex-wrap justify-center gap-2 bg-black/60 py-2.5 px-4 border-b border-white/10">
                          {selectedProject.gallery.map((_, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveSlide(idx)}
                              className={`rounded-md px-3 py-1 text-xs font-mono transition ${
                                activeSlide === idx
                                  ? "bg-cyan-400 text-neutral-950 font-bold"
                                  : "bg-white/10 text-neutral-300 hover:bg-white/20"
                              }`}
                            >
                              Slide {idx + 1}
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="p-6 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-cyan-500/15 border border-cyan-500/30 px-3 py-0.5 text-xs font-mono text-cyan-300">
                            {selectedProject.tag}
                          </span>
                          <span className="text-xs font-mono text-emerald-400">
                            ● {selectedProject.status}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                          {selectedProject.title}
                        </h3>

                        <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
                          {selectedProject.desc}
                        </p>

                        <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-4">
                          <p className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                            Fitur Utama & Arsitektur Sistem:
                          </p>
                          <ul className="space-y-1.5">
                            {selectedProject.highlights.map((item, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-neutral-200">
                                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-white/10">
                          <span className="text-xs font-mono text-indigo-300">
                            {selectedProject.tech}
                          </span>

                          {selectedProject.link && selectedProject.link !== "#" && (
                            <a
                              href={selectedProject.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-mono font-semibold text-white hover:border-cyan-400 hover:text-cyan-300 transition"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>GitHub Repo</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}

          {/* ================= 6. EXPERIENCE & ORGANIZATIONS ================= */}
          {activeTab === "Experience" && (
            <motion.section
              key="Experience"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2.5 text-cyan-400">
                    <Users className="h-7 w-7" />
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      EXPERIENCE & ORGANIZATIONS
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-neutral-400 mt-1">
                    Kepanitiaan, Organisasi & Dokumentasi Kegiatan Kemahasiswaan (2024 – Sekarang)
                  </p>
                </div>

                <span className="self-start sm:self-auto rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono text-cyan-300">
                  {experiences.length} Documented Experiences
                </span>
              </div>

              <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-2 [scrollbar-width:thin] [scrollbar-color:#22d3ee40_transparent]">
                {experiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c111d]/90 p-5 sm:p-7 hover:border-cyan-500/40 transition"
                  >
                    {exp.photos[0] && (
                      <img
                        src={exp.photos[0]}
                        alt=""
                        aria-hidden="true"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12] blur-[2px] scale-105 transition duration-500 group-hover:opacity-[0.18]"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090d16]/75 via-[#090d16]/85 to-[#090d16]/95" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
                      <div className="lg:col-span-5 flex items-center justify-center py-2">
                        <div className="relative flex items-center justify-center w-full max-w-[300px] h-[185px]">
                          <div
                            onClick={() =>
                              setSelectedExpPhoto({ src: exp.photos[0], title: exp.title })
                            }
                            className="relative z-10 -mr-4 w-[155px] sm:w-[165px] -rotate-3 cursor-pointer overflow-hidden rounded-xl border border-white/20 bg-neutral-900 shadow-2xl transition duration-300 hover:z-30 hover:rotate-0 hover:scale-105"
                          >
                            <div className="flex items-center gap-1 bg-neutral-200 px-2.5 py-1.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                            </div>
                            <div className="relative h-[125px] w-full bg-neutral-800 flex items-center justify-center">
                              <img
                                src={exp.photos[0]}
                                alt={`${exp.title} 1`}
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                                className="relative z-10 h-full w-full object-cover"
                              />
                              <span className="absolute text-[10px] font-mono text-neutral-400 text-center px-2">
                                Foto 1
                              </span>
                            </div>
                          </div>

                          <div
                            onClick={() =>
                              setSelectedExpPhoto({
                                src: exp.photos[1] || exp.photos[0],
                                title: exp.title,
                              })
                            }
                            className="relative z-20 mt-4 w-[155px] sm:w-[165px] rotate-2 cursor-pointer overflow-hidden rounded-xl border border-white/25 bg-neutral-900 shadow-2xl transition duration-300 hover:z-30 hover:rotate-0 hover:scale-105"
                          >
                            <div className="flex items-center gap-1 bg-neutral-200 px-2.5 py-1.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                            </div>
                            <div className="relative h-[125px] w-full bg-neutral-800 flex items-center justify-center">
                              <img
                                src={exp.photos[1] || exp.photos[0]}
                                alt={`${exp.title} 2`}
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                                className="relative z-10 h-full w-full object-cover"
                              />
                              <span className="absolute text-[10px] font-mono text-neutral-400 text-center px-2">
                                Foto 2
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                            {exp.title}
                          </h3>
                          <span className="flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                            <Calendar className="h-3.5 w-3.5" />
                            {exp.date}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-md bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-0.5 text-xs font-mono font-semibold text-cyan-300">
                            {exp.role}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-neutral-300">
                            <MapPin className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                            {exp.place}
                          </span>
                        </div>

                        <p className="text-justify text-xs sm:text-sm leading-relaxed text-neutral-300 pt-1">
                          {exp.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <AnimatePresence>
                {selectedExpPhoto && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedExpPhoto(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
                  >
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      onClick={(e) => e.stopPropagation()}
                      className="relative max-w-3xl w-full overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0b0f19] p-3 shadow-2xl"
                    >
                      <div className="flex items-center justify-between pb-2 px-1">
                        <span className="text-xs sm:text-sm font-bold text-white">
                          Dokumentasi • {selectedExpPhoto.title}
                        </span>
                        <button
                          onClick={() => setSelectedExpPhoto(null)}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs font-mono text-white hover:bg-cyan-400 hover:text-black transition"
                        >
                          ✕ Tutup
                        </button>
                      </div>
                      <img
                        src={selectedExpPhoto.src}
                        alt={selectedExpPhoto.title}
                        className="max-h-[75vh] w-full rounded-xl object-contain bg-black"
                      />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}

          {/* ================= 7. CERTIFICATES & CREDENTIALS ================= */}
          {activeTab === "Certificates" && (
            <motion.section
              key="Certificates"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-4xl space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2.5 text-cyan-400">
                    <Award className="h-7 w-7" />
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      CERTIFICATES & CREDENTIALS
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-neutral-400 mt-1">
                    Sertifikasi Kompetensi Resmi & Kredensial Terverifikasi
                  </p>
                </div>

                <span className="self-start sm:self-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono text-emerald-300">
                  {certificates.length} Verified Credential
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {certificates.map((cert, i) => (
                  <SpotlightCard
                    key={i}
                    className="group flex flex-col justify-between overflow-hidden p-0"
                  >
                    <div
                      onClick={() => setSelectedCert(cert)}
                      className="relative h-52 sm:h-60 w-full cursor-pointer overflow-hidden border-b border-white/10 bg-gradient-to-br from-cyan-950/60 via-neutral-900 to-indigo-950/60 flex items-center justify-center"
                    >
                      <img
                        src={cert.image}
                        alt={`Sertifikat ${cert.title}`}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="relative z-10 h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                      />

                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-0">
                        <Award className="h-10 w-10 text-cyan-400/50 mb-2" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400/70">
                          Certificate Preview
                        </span>
                        <span className="mt-1 text-xs font-semibold text-neutral-400">
                          {cert.title}
                        </span>
                      </div>

                      <span className="absolute top-3 right-3 z-20 rounded-full bg-black/70 border border-cyan-500/30 px-2.5 py-0.5 text-[10px] font-mono text-cyan-300 backdrop-blur-md">
                        {cert.year}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-semibold text-cyan-400">
                          {cert.issuer}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {cert.credentialId}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white leading-snug">
                        {cert.title}
                      </h3>

                      <p className="text-xs leading-relaxed text-neutral-400">
                        {cert.desc}
                      </p>

                      <div className="pt-2">
                        <button
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-cyan-400/50 hover:text-cyan-300 transition"
                        >
                          <span>Lihat Sertifikat Penuh</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>

              <AnimatePresence>
                {selectedCert && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedCert(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
                  >
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      onClick={(e) => e.stopPropagation()}
                      className="relative max-w-3xl w-full overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0b0f19] p-4 shadow-2xl space-y-3"
                    >
                      <div className="flex items-center justify-between px-1">
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-white">
                            {selectedCert.title}
                          </h4>
                          <p className="text-xs font-mono text-cyan-400">
                            {selectedCert.issuer} • {selectedCert.year}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedCert(null)}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs font-mono text-white hover:bg-cyan-400 hover:text-black transition"
                        >
                          ✕ Tutup
                        </button>
                      </div>

                      <img
                        src={selectedCert.image}
                        alt={selectedCert.title}
                        className="max-h-[75vh] w-full rounded-xl object-contain bg-black border border-white/10"
                      />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}

          {/* ================= 8. CONTACT ================= */}
          {activeTab === "Contact" && (
            <motion.section
              key="Contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-5xl rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-10 backdrop-blur-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1 text-xs font-mono text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>OPEN FOR AI, DATA & SOFTWARE COLLABORATION</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                    Mari Terhubung & <span className="text-cyan-400">Berkolaborasi</span>
                  </h2>

                  <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
                    Tertarik berdiskusi seputar proyek{" "}
                    <strong className="text-white">Artificial Intelligence</strong>,{" "}
                    <strong className="text-white">Big Data Analytics</strong>, Pengembangan Aplikasi{" "}
                    <strong className="text-white">Web/Mobile</strong>, Otomatisasi{" "}
                    <strong className="text-white">WhatsApp Bot</strong>, atau{" "}
                    <strong className="text-white">AR/VR</strong>? Hubungi saya melalui kanal di bawah ini.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {[
                      {
                        name: "WhatsApp",
                        handle: "+62 812-3456-7890",
                        href: `https://wa.me/${myWhatsApp}`,
                        icon: MessageCircle,
                        color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
                      },
                      {
                        name: "Gmail",
                        handle: "Kirim Email Langsung",
                        href: `mailto:${myEmail}`,
                        icon: Mail,
                        color: "text-rose-400 border-rose-500/30 bg-rose-500/10",
                      },
                      {
                        name: "LinkedIn",
                        handle: "Siti Mutmainnah",
                        href: "https://linkedin.com/in/username-linkedin-anda",
                        icon: Linkedin,
                        color: "text-sky-400 border-sky-500/30 bg-sky-500/10",
                      },
                      {
                        name: "GitHub",
                        handle: "Code & Repositories",
                        href: "https://github.com/username-github-anda",
                        icon: Github,
                        color: "text-neutral-200 border-white/20 bg-white/10",
                      },
                      {
                        name: "Instagram",
                        handle: "@username.instagram",
                        href: "https://instagram.com/username-ig-anda",
                        icon: Instagram,
                        color: "text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/10",
                      },
                    ].map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 hover:border-cyan-400/50 hover:bg-white/10 transition"
                      >
                        <div className={`rounded-lg border p-2 shrink-0 ${item.color}`}>
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white group-hover:text-cyan-300 transition">
                            {item.name}
                          </p>
                          <p className="text-[11px] font-mono text-neutral-400 truncate">
                            {item.handle}
                          </p>
                        </div>
                      </a>
                    ))}

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-cyan-500/30 bg-cyan-500/5 p-3 text-xs font-mono text-cyan-300 hover:bg-cyan-400 hover:text-neutral-950 hover:font-bold transition"
                    >
                      <span>{copiedEmail ? "✓ Gmail Tersalin!" : "Salin Alamat Gmail"}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 pt-1">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>Makassar, Sulawesi Selatan • Universitas Ciputra Makassar</span>
                  </div>
                </div>

                <form
                  onSubmit={handleSendWhatsApp}
                  className="lg:col-span-6 space-y-4 rounded-2xl border border-white/10 bg-[#0a0e17]/90 p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                      Quick Collaboration Message
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400">● Direct to WhatsApp</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-neutral-300">Nama / Instansi</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Budi — PT Teknologi Maju"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-neutral-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-neutral-300">Topik Diskusi</label>
                    <select
                      value={contactForm.topic}
                      onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-[#101624] px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-cyan-400 focus:outline-none"
                    >
                      <option value="AI & Big Data Analytics">AI & Big Data Analytics</option>
                      <option value="Pengembangan Aplikasi Web / Mobile">
                        Pengembangan Aplikasi Web / Mobile
                      </option>
                      <option value="Sistem Otomatisasi WhatsApp Bot">
                        Sistem Otomatisasi WhatsApp Bot
                      </option>
                      <option value="Pengembangan AR / VR Unity">
                        Pengembangan AR / VR Unity
                      </option>
                      <option value="Magang / Riset / Kolaborasi Lainnya">
                        Magang / Riset / Kolaborasi Lainnya
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-neutral-300">Detail Pesan</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Ceritakan singkat kebutuhan proyek atau diskusi Anda..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-neutral-500 focus:border-cyan-400 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 py-3 text-xs sm:text-sm font-bold text-neutral-950 shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:opacity-95 transition"
                  >
                    Kirim Pesan via WhatsApp →
                  </button>
                </form>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Marquee */}
      <footer className="relative z-10 w-full">
        <Marquee />
      </footer>
    </div>
  );
}