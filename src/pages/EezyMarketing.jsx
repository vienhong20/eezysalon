import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  MonitorSmartphone,
  Star,
  Share2,
  Camera,
  Search,
  ChevronRight,
  ArrowRight,
  ExternalLink,
  Maximize2,
  Gift,
  CheckCircle2,
  Check,
  Sparkles,
  Handshake,
  Lock,
  RefreshCw,
  Crown,
  BadgePercent,
  Smartphone,
} from "lucide-react";
import { CALENDLY_URL } from "../config";
import Button from "../components/Button";
import FadeIn from "../components/FadeIn";

const VIRTUAL_TOUR_URL = "https://tipsydaniapointe.com/";
const EASE = [0.22, 1, 0.36, 1];

/* ============================================================
   Google certification badges — recreated in code so the page
   renders complete out of the box (no image files needed).
   To use the official PNGs instead, drop them in /public/badges
   and swap each <mark> for <img src="/badges/...png" />.
   ============================================================ */
function GoogleWord({ className = "" }) {
  const colors = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"];
  return (
    <span className={`font-bold tracking-tight ${className}`}>
      {"Google".split("").map((ch, i) => (
        <span key={i} style={{ color: colors[i] }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function GoogleRing({ size = 38 }) {
  return (
    <span
      className="relative inline-block shrink-0 rounded-full"
      style={{
        width: size,
        height: size,
        background:
          "conic-gradient(#4285F4 0 25%, #EA4335 25% 50%, #FBBC05 50% 75%, #34A853 75% 100%)",
      }}
    >
      <span
        className="absolute rounded-full bg-white"
        style={{ inset: size * 0.27 }}
      />
    </span>
  );
}

function AnalyticsMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" className="shrink-0">
      <rect x="3" y="22" width="8" height="11" rx="4" fill="#E37400" />
      <rect x="14" y="12" width="8" height="21" rx="4" fill="#F9AB00" />
      <rect x="25" y="3" width="8" height="30" rx="4" fill="#F9AB00" />
    </svg>
  );
}

function PartnerBar() {
  return (
    <span
      className="block h-9 w-2.5 shrink-0 rounded-sm"
      style={{ background: "#4285F4" }}
    />
  );
}

const badges = [
  { mark: <GoogleRing />, title: <GoogleWord />, sub: "Marketing Platform · Certified" },
  { mark: <AnalyticsMark />, title: <GoogleWord />, sub: "Analytics · Certified Partner" },
  { mark: <PartnerBar />, title: <GoogleWord />, sub: "Partner" },
  {
    mark: <GoogleRing />,
    title: (
      <span>
        <GoogleWord /> <span className="font-semibold text-ink-soft">Ads</span>
      </span>
    ),
    sub: "Search · Certified",
  },
];

function BadgeCard({ badge }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-5 py-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      {badge.mark}
      <div className="leading-tight">
        <p className="text-[15px]">{badge.title}</p>
        <p className="mt-0.5 text-xs font-medium text-ink-soft">{badge.sub}</p>
      </div>
    </div>
  );
}

/* ============================================================
   H2 — Problem & Solution (4-feature grid)
   ============================================================ */
const pillars = [
  {
    icon: MapPin,
    title: "Tối Ưu Hóa SEO Địa Phương",
    sub: "Local SEO Optimization",
    desc: 'Đưa tiệm của bạn lên Top đầu Google Search & Google Maps. Khi khách tìm "Nail salon near me", tiệm bạn là lựa chọn số 1 — mang về lượng khách walk-in ổn định mỗi ngày.',
  },
  {
    icon: MonitorSmartphone,
    title: "Thiết Kế Website Chuẩn SEO",
    sub: "Premium Website Design",
    desc: "Khách đánh giá tiệm qua website trước khi bước qua cửa. Website sang trọng, chuẩn nhận diện thương hiệu, tải siêu tốc, tương thích mọi thiết bị di động, tích hợp sẵn book lịch.",
  },
  {
    icon: Star,
    title: "Quản Lý Đánh Giá Google",
    sub: "Google Review Management",
    desc: "Uy tín là vàng. Tự động thu thập đánh giá 5 sao từ khách hài lòng, kiểm soát và đẩy lùi các đánh giá tiêu cực — hồ sơ Google Business hoàn hảo, đáng tin cậy.",
  },
  {
    icon: Share2,
    title: "Quản Lý Mạng Xã Hội",
    sub: "Social Media Management",
    desc: "Biến Facebook & Instagram thành cỗ máy kéo khách. Sáng tạo nội dung, thiết kế hình ảnh chuyên nghiệp, đăng bài tương tác mỗi ngày — giữ khách quen, hút khách mới.",
  },
];

function PillarCard({ pillar }) {
  const { icon: Icon, title, sub, desc } = pillar;
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-xl hover:shadow-ink/10">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-tint text-brand transition-colors group-hover:bg-brand group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-base font-bold text-ink">{title}</h3>
      <p className="text-[11px] font-bold uppercase tracking-wider text-gold">
        {sub}
      </p>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">
        {desc}
      </p>
    </div>
  );
}

/* ============================================================
   Portfolio proof
   ============================================================ */
const portfolio = [
  {
    title: "Tipsy Nails — Dania Beach, FL",
    result:
      "Tối ưu hóa SEO địa phương xuất sắc, thống trị Top tìm kiếm khu vực, mang lại lượng lớn khách Walk-in.",
    href: "https://tipsydaniapointe.com/",
    rating: "4.9",
  },
  {
    title: "Picasso Nails",
    result:
      "Tối ưu hóa hồ sơ Google Business chuyên nghiệp giúp tăng tỷ lệ chuyển đổi và thu hút khách hàng đặt lịch.",
    href: "https://maps.app.goo.gl/bv43ZdE3EQPSJkKc6",
    rating: "4.8",
  },
  {
    title: "Chic Nails Lash Spa",
    result:
      "Tăng cường nhận diện thương hiệu. Hiển thị hình ảnh không gian sắc nét, vượt trội hơn hẳn các đối thủ cùng khu vực.",
    href: "https://maps.app.goo.gl/ig5Cte87iW2ooqwR7",
    rating: "5.0",
  },
];

function MiniMap({ rating }) {
  return (
    <div className="relative h-32 overflow-hidden bg-gradient-to-br from-brand-tint to-sand">
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:24px_24px]" />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white">
          <MapPin className="h-5 w-5" />
        </span>
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand shadow">
        #1 Google Maps
      </span>
      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-ink shadow">
        <Star className="h-3 w-3 fill-gold text-gold" /> {rating}
      </span>
    </div>
  );
}

function PortfolioCard({ item }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-2xl hover:shadow-ink/10">
      <MiniMap rating={item.rating} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-ink">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
          {item.result}
        </p>
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          Khám phá trên Google Maps
          <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}

/* ============================================================
   "SEO là gì" — phone mock of a Google Maps result
   ============================================================ */
function SeoResultPhone() {
  return (
    <div className="relative mx-auto w-full max-w-[280px]">
      <div className="rounded-[2.2rem] border-[7px] border-ink bg-ink shadow-2xl shadow-ink/25">
        <div className="overflow-hidden rounded-[1.6rem] bg-cream">
          {/* search bar */}
          <div className="flex items-center gap-2 bg-white px-3 py-3 shadow-sm">
            <Search className="h-4 w-4 text-ink-soft" />
            <span className="text-sm font-medium text-ink">nail salon near me</span>
          </div>
          {/* mini map */}
          <div className="relative h-20 bg-gradient-to-br from-brand-tint to-sand">
            <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:20px_20px]" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white">
                <MapPin className="h-4 w-4" />
              </span>
            </span>
          </div>
          {/* results */}
          <div className="space-y-2 p-3">
            <div className="rounded-xl border border-brand/40 bg-white p-3 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-ink">Luxe Nails & Spa</p>
                <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
                  #1
                </span>
              </div>
              <div className="mt-1 flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                ))}
                <span className="ml-1 text-[11px] font-semibold text-ink-soft">
                  4.9 · Mở cửa
                </span>
              </div>
              <span className="mt-2 inline-block rounded-full bg-brand-tint px-2 py-0.5 text-[10px] font-bold text-brand">
                ★ Tiệm của bạn
              </span>
            </div>
            {[
              { n: "Đối thủ A", r: "4.1" },
              { n: "Đối thủ B", r: "3.8" },
            ].map((c, i) => (
              <div
                key={c.n}
                className="rounded-xl border border-line bg-white/60 p-2.5"
                style={{ opacity: 0.65 - i * 0.12 }}
              >
                <p className="text-xs font-semibold text-ink-soft">{c.n}</p>
                <p className="text-[10px] text-ink-soft">★ {c.r}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="absolute -right-3 top-16 rotate-6 rounded-full bg-gold-bright px-3 py-1 text-xs font-extrabold text-brand-deep shadow-lg">
        TOP 1 🎯
      </span>
    </div>
  );
}

/* ============================================================
   "Tại sao chọn EezyMarketing" — 4 differentiators
   ============================================================ */
const whyUs = [
  {
    icon: Lock,
    title: "🏆 Độc quyền theo khu vực (Zipcode)",
    desc: "Chúng tôi cam kết chỉ phục vụ 1 tiệm nail duy nhất trong 1 mã Zipcode — không bao giờ nhận SEO cho tiệm đối thủ cạnh tranh sát vách bạn.",
  },
  {
    icon: Camera,
    title: '📸 Vũ khí bí mật "Google 360"',
    desc: "Là đối tác Google Partner, chúng tôi chụp 3D thực tế ảo để khách \"đi dạo\" xem sự sang trọng bên trong tiệm ngay trên điện thoại trước khi đặt lịch.",
  },
  {
    icon: Handshake,
    title: "🤝 Không qua tổng đài — hỗ trợ 1-1",
    desc: "Không phải bấm phím 1, phím 2 chờ đợi mỏi mòn. Bạn làm việc trực tiếp với Chuyên gia hiểu rõ tiệm của bạn như chính bạn.",
  },
  {
    icon: RefreshCw,
    title: "🔄 Đồng bộ hoàn hảo (All-in-One)",
    desc: "Website kéo khách, AI nghe điện thoại chốt lịch, phần mềm chia Turn — tất cả trong một hệ sinh thái. Không cần thuê 3-4 công ty khác nhau.",
  },
];

/* ============================================================
   Pricing comparison
   ============================================================ */
const pricing = [
  {
    service: "Website chuẩn SEO",
    others: "$499 – $999 (setup)",
    eezy: "$399",
    unit: "một lần",
    note: "Code tay hiện đại, tải trang siêu nhanh, tích hợp sẵn nút gọi AI.",
  },
  {
    service: "Local SEO & Google Review",
    others: "$199 – $299 / tháng",
    eezy: "$149",
    unit: "/ tháng",
    note: "Tối ưu từ khóa địa phương, tự động xin review 5★ từ khách.",
  },
  {
    service: "Google 360 Virtual Tour",
    others: "Thường không có (>$500)",
    eezy: "$299",
    unit: "một lần",
    note: "Chuyên gia Google Partner tới chụp trực tiếp tại tiệm.",
  },
  {
    service: "Độc quyền Zipcode",
    others: "Yêu cầu hợp đồng dài hạn",
    eezy: "CÓ",
    unit: "áp dụng ngay",
    note: "Không nhận SEO cho tiệm đối thủ cùng Zipcode.",
  },
];

function PriceCompareCard({ row }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg">
      <p className="text-sm font-bold text-ink">{row.service}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
            Công ty khác
          </p>
          <p className="mt-0.5 text-sm font-medium text-ink-soft">{row.others}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold uppercase tracking-wide text-brand">
            EezyMarketing
          </p>
          <p className="mt-0.5 text-2xl font-black leading-none text-brand">
            {row.eezy}
            <span className="ml-1 text-xs font-semibold text-ink-soft">
              {row.unit}
            </span>
          </p>
        </div>
      </div>
      <p className="mt-4 flex items-start gap-2 border-t border-line pt-3 text-xs leading-relaxed text-ink-soft">
        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={3} />
        {row.note}
      </p>
    </div>
  );
}

/* ============================================================
   Page
   ============================================================ */
export default function EezyMarketing() {
  return (
    <>
      {/* ---------------- 1. Hero ---------------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-tint blur-3xl" />
          <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-gold-soft/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-5 pb-12 pt-10 text-center sm:px-8 lg:pt-14">
          <nav className="flex items-center justify-center gap-1.5 text-sm text-ink-soft">
            <Link to="/" className="hover:text-brand">
              Trang Chủ
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium text-ink">Sản phẩm</span>
            <ChevronRight className="h-4 w-4" />
            <span className="font-semibold text-brand">EezyMarketing</span>
          </nav>

          <FadeIn>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-bold text-brand shadow-sm">
              <MapPin className="h-4.5 w-4.5" />
              EezyMarketing · Google Partner
            </span>
            <h1 className="mt-5 text-3xl font-extrabold uppercase leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Thống trị <span className="text-brand">Google Maps.</span> Biến
              người tìm kiếm thành{" "}
              <span className="relative whitespace-nowrap">
                khách hàng thân thiết
                <svg
                  className="absolute -bottom-1 left-0 w-full"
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
              </span>
              .
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Không cần đốt tiền chạy quảng cáo rác. EezyMarketing mang đến giải
              pháp tiếp thị toàn diện: từ Website chuẩn SEO, Quản lý Đánh giá
              (Review) đến Mạng xã hội — giúp tiệm Nail của bạn luôn xuất hiện đầu
              tiên khi khách hàng tìm kiếm.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="group"
              >
                Nhận Bảng Phân Tích SEO Tiệm Miễn Phí
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button as="a" href="#virtual-tour" variant="outline" size="lg">
                Xem Virtual Tour
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ---------------- Google certifications ---------------- */}
      <section className="border-y border-line bg-sand/60 py-12">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Đối tác & chứng nhận chính thức
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-lg font-extrabold tracking-tight text-ink sm:text-xl">
              Thực hiện trực tiếp bởi đội ngũ Google Partner & Certified
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center lg:gap-4">
              {badges.map((b, i) => (
                <BadgeCard key={i} badge={b} />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ---------------- SEO là gì ---------------- */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <Smartphone className="h-4 w-4" /> SEO là gì?
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">
              Vì sao tiệm nail của bạn nhất định cần SEO?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Hiểu đơn giản: khi khách trong khu vực gõ{" "}
              <span className="font-semibold text-ink">"nail salon near me"</span>
              , tiệm của bạn xuất hiện ngay{" "}
              <span className="font-semibold text-brand">Top 1–3 trên Google Maps</span>{" "}
              — thay vì chìm nghỉm ở trang 2, trang 3.
            </p>

            <div className="mt-7 space-y-4">
              {[
                {
                  icon: BadgePercent,
                  title: "Không trả tiền cho mỗi cú click",
                  desc: "Khác với quảng cáo Facebook hay Yelp (hết tiền là hết khách), SEO xây nền tảng vững chắc. Lên Top rồi, khách Walk-in tự tìm đến mỗi ngày — miễn phí.",
                },
                {
                  icon: Star,
                  title: "Niềm tin tuyệt đối",
                  desc: "80% khách mới chọn tiệm Top 1 Google Maps có nhiều review 5★ nhất. SEO là cách để Google \"tin tưởng\" và ưu tiên giới thiệu tiệm bạn.",
                },
              ].map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-ink">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-br from-brand-tint via-sand to-gold-soft/30 blur-2xl" />
              <SeoResultPhone />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ---------------- 2. Problem & Solution (4 pillars) ---------------- */}
      <section className="border-t border-line bg-sand/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <TrendingUpInline /> Vấn đề & giải pháp
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">
              Xây dựng bộ mặt online đẳng cấp — thu hút lượng khách Walk-in không
              giới hạn.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Nhiều chủ tiệm đang tốn hàng ngàn đô cho các công ty marketing nhưng
              không thấy hiệu quả. EezyMarketing tập trung vào những giá trị mang
              lại doanh thu thực tế.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.08}>
                <PillarCard pillar={p} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 3. Why us + live 360 tour ---------------- */}
      <section id="virtual-tour" className="border-y border-line py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <Sparkles className="h-4 w-4" /> Vũ khí độc quyền
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">
              Tại sao chọn EezyMarketing thay vì các công ty khác?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Trong khi các công ty khác chỉ hứa hẹn, chúng tôi là Chuyên gia
              Google Partner mang đến trải nghiệm "Mắt thấy, tai nghe".
            </p>
          </FadeIn>

          {/* browser frame */}
          <FadeIn delay={0.1}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-ink/15">
              <div className="flex items-center gap-3 border-b border-line bg-cream/70 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="mx-auto flex w-full max-w-sm items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs text-ink-soft">
                  <span className="h-3 w-3 rounded-full border-2 border-brand" />
                  <span className="truncate">tipsydaniapointe.com</span>
                </div>
                <a
                  href={VIRTUAL_TOUR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden shrink-0 items-center gap-1 text-xs font-semibold text-brand hover:text-brand-dark sm:inline-flex"
                >
                  <Maximize2 className="h-3.5 w-3.5" /> Toàn màn hình
                </a>
              </div>
              <div className="relative w-full bg-ink/5">
                <iframe
                  src={VIRTUAL_TOUR_URL}
                  title="Google 360 Virtual Tour — Tipsy Salon, Dania Pointe"
                  className="h-[420px] w-full sm:h-[560px]"
                  loading="lazy"
                  allow="accelerometer; gyroscope; xr-spatial-tracking; fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-ink-soft">
              👆 Dùng tay vuốt để trải nghiệm thực tế không gian Tipsy Salon tại
              Dania Pointe do EezyMarketing thực hiện.
            </p>
          </FadeIn>

          {/* 4 differentiators */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {whyUs.map((d, i) => {
              const Icon = d.icon;
              return (
                <FadeIn key={d.title} delay={i * 0.06}>
                  <div className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-soft text-brand-deep">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-ink">{d.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {d.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- 4. Portfolio proof ---------------- */}
      <section className="border-t border-line bg-sand/40 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <Search className="h-4 w-4" /> Bằng chứng thép
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">
              Không chỉ đẹp, mà còn phải đứng đầu tìm kiếm.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Dưới đây là các dự án đã thành công thống trị Top Google Maps — kết
              quả thực tế, không chỉ là lời hứa.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {portfolio.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <PortfolioCard item={item} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 5. Pricing comparison ---------------- */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <BadgePercent className="h-4 w-4" /> Bảng giá minh bạch
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">
              Chất lượng cao cấp — chi phí tốt hơn các công ty lớn.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Các công ty lớn thường thu phí setup $500–$1,500+ kèm $199–$499/tháng.
              EezyMarketing cho bạn nhiều hơn, với chi phí hợp lý hơn.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pricing.map((row, i) => (
              <FadeIn key={row.service} delay={i * 0.08}>
                <PriceCompareCard row={row} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 6. Ultimate combo CTA ---------------- */}
      <section id="booking" className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <FadeIn>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Sẵn sàng "lột xác" cho tiệm nail của bạn?
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <motion.div
              initial={{ scale: 0.97 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative mt-8 overflow-hidden rounded-3xl border-2 border-gold bg-brand-deep p-8 text-left shadow-2xl shadow-brand/40 sm:p-10"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-gold/20 blur-3xl" />
              <div className="relative flex flex-col items-start gap-5 sm:flex-row">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold-bright text-brand-deep">
                  <Gift className="h-7 w-7" />
                </span>
                <div>
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-gold-bright px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-brand-deep">
                    <Crown className="h-3.5 w-3.5" /> Gói Eezy All-In-One · Khuyên
                    dùng
                  </p>

                  <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-1">
                    <span className="text-5xl font-black tracking-tight text-white">
                      $0
                    </span>
                    <span className="pb-1.5 text-lg font-bold text-white/80">
                      phí setup
                    </span>
                    <span className="mb-1.5 rounded-full bg-gold-bright px-3 py-1 text-xs font-extrabold text-brand-deep">
                      TIẾT KIỆM $698
                    </span>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                    Khi nâng cấp sang hệ thống máy quẹt thẻ & Merchant Services của{" "}
                    <span className="font-bold text-gold-bright">
                      EezyPay (Clover)
                    </span>
                    , bạn được TẶNG NGAY trọn gói cao cấp — chỉ đóng{" "}
                    <span className="font-bold text-gold-bright">$149/tháng</span>{" "}
                    duy trì SEO & Server.
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {[
                      "Thiết kế Website chuẩn SEO cao cấp — MIỄN PHÍ",
                      "Gói Google 360 Virtual Tour — MIỄN PHÍ 100%",
                      "Độc quyền Zipcode — không nhận tiệm đối thủ",
                      "Chỉ $149/tháng duy trì SEO & Server",
                    ].map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm font-medium text-white/90"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-bright" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <Button
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="mt-8"
            >
              Nâng Cấp Hệ Thống & Nhận Quà Ngay
              <ArrowRight className="h-5 w-5" />
            </Button>
            <p className="mt-4 text-sm text-ink-soft">
              Tư vấn 1-1 trực tiếp với Chuyên gia — không qua tổng đài.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

/* tiny inline up-trend mark for the eyebrow (kept local to avoid an extra import) */
function TrendingUpInline() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M17 7h4v4" />
    </svg>
  );
}
