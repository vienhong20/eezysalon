import { Check, Sparkles, Globe, Crown, Gift, ArrowRight } from "lucide-react";
import { CALENDLY_URL } from "../config";
import FadeIn from "./FadeIn";
import Button from "./Button";

const tiers = [
  {
    name: "Gói Starter",
    tag: "Quản lý & AI",
    icon: Sparkles,
    price: "$149",
    period: "/ tháng",
    note: "Chọn 1 module phần mềm",
    features: [
      "Chọn 1: phần mềm EezyTurn hoặc EezyReception",
      "Thu phí theo tháng, linh hoạt",
      "Cập nhật & hỗ trợ kỹ thuật",
      "Đào tạo sử dụng cho nhân viên",
    ],
    cta: "Bắt Đầu",
    variant: "outline",
    featured: false,
  },
  {
    name: "Gói Online",
    tag: "Marketing",
    icon: Globe,
    price: "$899",
    period: "/ setup",
    note: "+ $49 / tháng duy trì",
    features: [
      "Website chuẩn SEO riêng cho tiệm",
      "Tối ưu Google Business Profile",
      "Phí setup 1 lần + phí duy trì",
      "Báo cáo thứ hạng & lượt truy cập",
    ],
    cta: "Đăng Ký",
    variant: "outline",
    featured: false,
  },
  {
    name: "Gói Ultimate",
    tag: "ALL-IN-ONE",
    icon: Crown,
    price: "MIỄN PHÍ",
    period: "phần mềm",
    note: "Chỉ cần dùng dịch vụ Merchant Clover",
    condition:
      "Điều kiện: Đổi máy quẹt thẻ sang Clover & hệ thống Merchant của chúng tôi.",
    features: [
      "MIỄN PHÍ phần mềm chia Turn EezyTurn",
      "TẶNG NGAY gói Google 360 Virtual Tour — trị giá $500",
      "Máy Clover hiện đại · phí thấp · Next-day",
      "Trợ lý AI & Marketing trong hệ sinh thái",
      "Chuyên gia thiết lập trực tiếp 1-1",
    ],
    cta: "Đăng Ký Ngay",
    variant: "gold",
    featured: true,
  },
];

function Tier({ tier }) {
  const { icon: Icon, featured } = tier;

  return (
    <div
      className={`relative flex h-full flex-col rounded-3xl p-7 sm:p-8 ${
        featured
          ? "bg-brand-deep text-white shadow-2xl shadow-brand/30 ring-1 ring-gold/40 lg:-mt-4 lg:scale-[1.03]"
          : "border border-line bg-surface text-ink shadow-sm"
      }`}
    >
      {featured && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold-bright px-4 py-1.5 text-xs font-bold text-brand-deep shadow-lg">
          <Crown className="h-3.5 w-3.5" /> GIÁ TRỊ TỐT NHẤT
        </span>
      )}

      {/* header */}
      <div className="flex items-center gap-3">
        <span
          className={`grid h-11 w-11 place-items-center rounded-xl ${
            featured ? "bg-white/10 text-gold-bright" : "bg-brand-tint text-brand"
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-lg font-extrabold tracking-tight">{tier.name}</p>
          <p
            className={`text-xs font-bold uppercase tracking-wider ${
              featured ? "text-gold-bright" : "text-gold"
            }`}
          >
            {tier.tag}
          </p>
        </div>
      </div>

      {/* price */}
      <div className="mt-6 flex items-end gap-2">
        <span className="text-4xl font-black tracking-tight">{tier.price}</span>
        <span
          className={`pb-1 text-sm font-semibold ${
            featured ? "text-white/70" : "text-ink-soft"
          }`}
        >
          {tier.period}
        </span>
      </div>
      <p
        className={`mt-1 text-sm ${
          featured ? "text-white/70" : "text-ink-soft"
        }`}
      >
        {tier.note}
      </p>

      {/* condition (ultimate only) */}
      {tier.condition && (
        <div className="mt-5 rounded-2xl border border-gold/30 bg-white/5 px-4 py-3 text-xs font-medium leading-relaxed text-gold-soft">
          {tier.condition}
        </div>
      )}

      {/* features */}
      <ul className="mt-6 space-y-3.5">
        {tier.features.map((f) => {
          const isGift = f.includes("$500");
          return (
            <li key={f} className="flex items-start gap-3">
              <span
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                  featured
                    ? "bg-gold-bright text-brand-deep"
                    : "bg-brand-tint text-brand"
                }`}
              >
                {isGift ? (
                  <Gift className="h-3 w-3" />
                ) : (
                  <Check className="h-3 w-3" strokeWidth={3} />
                )}
              </span>
              <span
                className={`text-sm leading-snug ${
                  featured ? "text-white/90" : "text-ink"
                } ${isGift ? "font-bold" : "font-medium"}`}
              >
                {f}
              </span>
            </li>
          );
        })}
      </ul>

      {/* cta */}
      <div className="mt-8 pt-2">
        <Button
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant={tier.variant}
          size="lg"
          className="w-full"
        >
          {tier.cta}
          <ArrowRight className="h-4.5 w-4.5" />
        </Button>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="bg-sand/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Bảng giá & Gói dịch vụ
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Chọn Gói Phù Hợp Với Tiệm Của Bạn
          </h2>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Linh hoạt từng phần — hoặc sở hữu trọn bộ hệ sinh thái{" "}
            <span className="font-semibold text-brand">gần như miễn phí</span>{" "}
            khi đồng hành cùng dịch vụ Merchant của chúng tôi.
          </p>
        </FadeIn>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <FadeIn key={tier.name} delay={i * 0.1} className="h-full">
              <Tier tier={tier} />
            </FadeIn>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-ink-soft">
          * Giá minh hoạ — con số cuối cùng được điều chỉnh theo nhu cầu thực tế
          của tiệm trong buổi tư vấn 1-1.
        </p>
      </div>
    </section>
  );
}
