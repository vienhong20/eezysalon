import { Link } from "react-router-dom";
import {
  LayoutGrid,
  Globe,
  PhoneCall,
  MonitorPlay,
  CreditCard,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import FadeIn from "./FadeIn";
import {
  TurnVisual,
  MarketingVisual,
  ReceptionVisual,
  SignageVisual,
  PayVisual,
} from "./visuals";

const features = [
  {
    eyebrow: "EezyTurn",
    icon: LayoutGrid,
    href: "/eezyturn",
    title: "Thuật toán chia Turn Polished & FIFO",
    desc: "Tự động tính Full/Half turn, chia combo, chặn turn thông minh để bảo vệ lịch hẹn. Chấm dứt cãi vã giữa thợ.",
    bullets: [
      "Tự động tính Full / Half turn & chia combo",
      "Chặn turn thông minh, bảo vệ lịch hẹn",
      "Minh bạch tuyệt đối — chấm dứt cãi vã",
    ],
    Visual: TurnVisual,
  },
  {
    eyebrow: "EezyMarketing",
    icon: Globe,
    href: "/eezymarketing",
    title: "Thống trị Google Maps",
    desc: "Thiết kế Website chuẩn SEO và đặc quyền chụp ảnh Google 360 Virtual Tour ngay bên trong tiệm của bạn.",
    bullets: [
      "Website chuẩn SEO, lên top tìm kiếm",
      "Tối ưu Google Business, hút đánh giá 5★",
      "Đặc quyền chụp Google 360 Virtual Tour",
    ],
    Visual: MarketingVisual,
  },
  {
    eyebrow: "EezyReception",
    icon: PhoneCall,
    href: "/eezyreception",
    title: "Lễ tân ảo AI trực điện thoại 24/7",
    desc: "Tự động trả lời giá tiền, chốt lịch hẹn và đồng bộ khóa thẻ thợ trực tiếp lên bảng Turn — không bỏ lỡ cuộc gọi nào.",
    bullets: [
      "Trả lời giá & dịch vụ tức thì, 24/7",
      "Tự động chốt và xác nhận lịch hẹn",
      "Đồng bộ khóa thẻ thợ lên bảng Turn",
    ],
    Visual: ReceptionVisual,
  },
  {
    eyebrow: "EezySignage",
    icon: MonitorPlay,
    href: "/eezysignage",
    title: "Màn hình Menu kỹ thuật số & Upsell",
    desc: "Menu kỹ thuật số hiện đại hiển thị dịch vụ, combo và khuyến mãi ngay tại ghế khách — tăng giá trị mỗi hóa đơn mà thợ không cần mở lời.",
    bullets: [
      "Menu số đẹp mắt, cập nhật giá tức thì",
      "Tự động gợi ý combo, upsell tại ghế",
      "Tăng giá trị trung bình mỗi hóa đơn",
    ],
    Visual: SignageVisual,
  },
  {
    eyebrow: "EezyPay · Merchant Services",
    icon: CreditCard,
    href: "/eezypay",
    title: "Hệ thống máy Clover hiện đại",
    desc: "Máy quẹt thẻ Clover hiện đại: duyệt hồ sơ nhanh, không phí ẩn và nhận tiền ngay ngày hôm sau.",
    bullets: [
      "Duyệt hồ sơ nhanh, thủ tục dễ dàng",
      "Không phí ẩn — minh bạch tuyệt đối",
      "Nhận tiền Next-day, dòng tiền khỏe",
    ],
    Visual: PayVisual,
  },
];

function FeatureRow({ feature, index }) {
  const { eyebrow, icon: Icon, href, title, desc, bullets, Visual } = feature;
  const reverse = index % 2 === 1;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Copy */}
      <FadeIn
        y={28}
        className={reverse ? "lg:order-2 lg:pl-6" : "lg:order-1 lg:pr-6"}
      >
        <div className="flex items-center gap-4">
          <span className="text-5xl font-black leading-none text-line">
            0{index + 1}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-bold text-brand shadow-sm">
            <Icon className="h-4.5 w-4.5" />
            {eyebrow}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {title}
        </h3>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          {desc}
        </p>

        <ul className="mt-6 space-y-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <span className="text-sm font-medium text-ink">{b}</span>
            </li>
          ))}
        </ul>

        <Link
          to={href}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          Tìm hiểu chi tiết
          <ArrowRight className="h-4 w-4" />
        </Link>
      </FadeIn>

      {/* Visual */}
      <FadeIn
        y={28}
        delay={0.1}
        className={reverse ? "lg:order-1" : "lg:order-2"}
      >
        <div className="relative">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-tint via-sand to-gold-soft/30 blur-sm" />
          <Visual />
        </div>
      </FadeIn>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Hệ sinh thái EezySalon
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            5 Trụ Cột Vận Hành Tiệm Nail
          </h2>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Một hệ sinh thái khép kín — từ chia turn, marketing, lễ tân AI đến
            thanh toán. Tất cả nói chuyện với nhau, vận hành như một.
          </p>
        </FadeIn>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {features.map((feature, i) => (
            <FeatureRow key={feature.eyebrow} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
