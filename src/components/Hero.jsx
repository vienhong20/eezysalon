import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Star,
  ShieldCheck,
  Camera,
  PhoneCall,
  Check,
} from "lucide-react";
import { CALENDLY_URL } from "../config";
import Button from "./Button";

const EASE = [0.22, 1, 0.36, 1];

/* --- Fake "Turn board" so the hero shows a real-looking product screen --- */
const techs = [
  { name: "Lan", turns: 3, tone: "bg-brand text-white" },
  { name: "Mai", turns: 2, tone: "bg-gold-bright text-brand-deep" },
  { name: "Kim", turns: 2, tone: "bg-ink text-white" },
  { name: "Tina", turns: 1, tone: "bg-brand-dark text-white" },
];

const turns = [
  { id: "#214", svc: "Bột + Chân nước", type: "Full", tech: "Mai" },
  { id: "#215", svc: "Tay chân nước", type: "Half", tech: "Kim" },
  { id: "#216", svc: "Dip Powder", type: "Full", tech: "Lan" },
];

function TurnBoard() {
  return (
    <div className="relative rounded-3xl border border-line bg-surface p-5 shadow-2xl shadow-ink/10 sm:p-6">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-tint text-brand">
            <Sparkles className="h-4.5 w-4.5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-ink">EezyTurn</p>
            <p className="text-xs text-ink-soft">Bảng chia Turn · Hôm nay</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-tint px-2.5 py-1 text-[11px] font-bold text-brand">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          FIFO LIVE
        </span>
      </div>

      {/* technician turn counts */}
      <div className="mt-5 grid grid-cols-4 gap-2">
        {techs.map((t) => (
          <div
            key={t.name}
            className="rounded-2xl border border-line bg-cream/60 p-2.5 text-center"
          >
            <div
              className={`mx-auto grid h-9 w-9 place-items-center rounded-full text-sm font-bold ${t.tone}`}
            >
              {t.name[0]}
            </div>
            <p className="mt-1.5 text-xs font-semibold text-ink">{t.name}</p>
            <p className="text-[11px] text-ink-soft">{t.turns} turn</p>
          </div>
        ))}
      </div>

      {/* live assignments */}
      <div className="mt-4 space-y-2">
        {turns.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between rounded-2xl border border-line bg-cream/50 px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                Khách {r.id}
              </p>
              <p className="truncate text-xs text-ink-soft">{r.svc}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  r.type === "Full"
                    ? "bg-brand text-white"
                    : "bg-gold-soft text-brand-deep"
                }`}
              >
                {r.type}
              </span>
              <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-semibold text-white">
                {r.tech}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* footer */}
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-brand-deep px-3.5 py-2.5 text-white">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
          <Check className="h-4 w-4 text-gold-bright" />
          Tự động chia combo · Chống chặn turn
        </span>
        <span className="text-xs font-bold text-gold-bright">+12 hôm nay</span>
      </div>
    </div>
  );
}

function FloatingCard({ className, icon: Icon, title, sub, tone }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
      className={`absolute z-20 flex items-center gap-2.5 rounded-2xl border border-line bg-surface/95 px-3.5 py-2.5 shadow-xl shadow-ink/10 backdrop-blur ${className}`}
    >
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${tone}`}
      >
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div className="leading-tight">
        <p className="text-xs font-bold text-ink">{title}</p>
        <p className="text-[11px] text-ink-soft">{sub}</p>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* decorative glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-tint blur-3xl" />
        <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-gold-soft/40 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:pb-28 lg:pt-20">
        {/* ---------- Copy ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink-soft shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Thiết lập trực tiếp bởi Chuyên gia — không qua tổng đài
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Giải Pháp{" "}
            <span className="relative whitespace-nowrap text-brand">
              All-In-One
              <svg
                className="absolute -bottom-1.5 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C60 3 120 3 180 6C220 8 260 5 298 3"
                  stroke="var(--color-gold-bright)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Tối Ưu Vận Hành Tiệm Nail.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Từ thuật toán chia Turn chống cãi vã, Trợ lý AI nghe gọi 24/7,
            Marketing đa kênh đến hệ thống POS Clover phí thấp. Tất cả được thiết
            lập trực tiếp bởi Chuyên gia.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="group"
            >
              Đặt Lịch Tư Vấn 1-1
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button as="a" href="#features" variant="outline" size="lg">
              Khám Phá Tính Năng
            </Button>
          </div>

          {/* trust row */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-1 text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
            <p className="text-sm text-ink-soft">
              <span className="font-bold text-ink">5 salon hàng đầu</span> đang
              vận hành mỗi ngày
            </p>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft">
              <ShieldCheck className="h-4 w-4 text-brand" />
              Không phí ẩn
            </span>
          </div>
        </motion.div>

        {/* ---------- Visual ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <TurnBoard />

          <FloatingCard
            className="-right-3 -top-5 sm:-right-6"
            icon={Camera}
            title="Google 360° Tour"
            sub="Đang phát · 4.9 ★"
            tone="bg-gold-bright text-brand-deep"
          />
          <FloatingCard
            className="-bottom-6 -left-3 hidden sm:flex sm:-left-6"
            icon={PhoneCall}
            title="AI Lễ Tân · 24/7"
            sub="Vừa chốt 1 lịch hẹn"
            tone="bg-brand text-white"
          />
        </motion.div>
      </div>
    </section>
  );
}
