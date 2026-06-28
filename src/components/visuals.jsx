import {
  Sparkles,
  Star,
  MapPin,
  Camera,
  Navigation,
  Clock,
  Bot,
  CheckCircle2,
  Check,
  CreditCard,
  BadgeCheck,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

/* ============================================================
   Stylized product mockups — shared by the Home features
   section and the individual product pages.
   ============================================================ */

export function TurnVisual() {
  const techs = [
    { n: "Lan", t: "3", tone: "bg-brand text-white" },
    { n: "Mai", t: "2", tone: "bg-gold-bright text-brand-deep" },
    { n: "Kim", t: "2", tone: "bg-ink text-white" },
    { n: "Tina", t: "1", tone: "bg-brand-dark text-white" },
  ];
  return (
    <div className="rounded-3xl border border-line bg-surface p-5 shadow-xl shadow-ink/5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-ink">Bảng chia Turn</p>
        <span className="rounded-full bg-brand-tint px-2.5 py-1 text-[11px] font-bold text-brand">
          FIFO tự động
        </span>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {techs.map((t) => (
          <div
            key={t.n}
            className="rounded-2xl border border-line bg-cream/60 p-2 text-center"
          >
            <div
              className={`mx-auto grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${t.tone}`}
            >
              {t.n[0]}
            </div>
            <p className="mt-1 text-[11px] font-semibold text-ink">{t.n}</p>
            <p className="text-[10px] text-ink-soft">{t.t} turn</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <span className="flex-1 rounded-xl bg-brand px-3 py-2 text-center text-xs font-bold text-white">
          Full Turn
        </span>
        <span className="flex-1 rounded-xl bg-gold-soft px-3 py-2 text-center text-xs font-bold text-brand-deep">
          Half Turn
        </span>
        <span className="flex-1 rounded-xl border border-line bg-cream px-3 py-2 text-center text-xs font-bold text-ink-soft">
          Combo
        </span>
      </div>
    </div>
  );
}

export function MarketingVisual() {
  return (
    <div className="rounded-3xl border border-line bg-surface p-5 shadow-xl shadow-ink/5">
      <div className="relative h-24 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-tint to-sand">
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:22px_22px]" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white">
            <MapPin className="h-4.5 w-4.5" />
          </span>
        </span>
        <span className="absolute right-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand shadow">
          #1 Google Maps
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-ink">Luxe Nails & Spa</p>
          <div className="mt-0.5 flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
            ))}
            <span className="ml-1 text-xs font-semibold text-ink-soft">
              4.9 · 327 đánh giá
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-2xl bg-brand-deep px-3 py-2.5 text-white">
        <Camera className="h-4.5 w-4.5 text-gold-bright" />
        <span className="text-xs font-bold">Google 360° Virtual Tour</span>
        <span className="ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
          Đang phát
        </span>
      </div>
      <div className="mt-3 flex gap-2 text-[11px] font-semibold text-ink-soft">
        <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1">
          <Clock className="h-3.5 w-3.5" /> Mở cửa
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1">
          <Navigation className="h-3.5 w-3.5" /> Chỉ đường
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-2.5 py-1 text-brand">
          Đặt lịch
        </span>
      </div>
    </div>
  );
}

export function ReceptionVisual() {
  return (
    <div className="rounded-3xl border border-line bg-surface p-5 shadow-xl shadow-ink/5">
      <div className="flex items-center gap-2.5 border-b border-line pb-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white">
          <Bot className="h-4.5 w-4.5" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold text-ink">AI Lễ Tân</p>
          <p className="text-[11px] text-brand">● Đang trả lời cuộc gọi</p>
        </div>
        <span className="ml-auto text-[11px] font-semibold text-ink-soft">
          24/7
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-sand px-3 py-2 text-xs text-ink">
          Tiệm còn nhận khách 6h tối nay không ạ?
        </div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand px-3 py-2 text-xs text-white">
          Dạ còn ạ! Bột màu $45. Em đặt 6:15 chiều với thợ Mai nha chị 💅
        </div>
        <div className="max-w-[60%] rounded-2xl rounded-tl-sm bg-sand px-3 py-2 text-xs text-ink">
          Dạ ok em 👍
        </div>
      </div>

      <div className="mt-4 flex items-center gap-1.5 rounded-2xl bg-brand-tint px-3 py-2.5 text-xs font-bold text-brand">
        <CheckCircle2 className="h-4 w-4" />
        Đã chốt lịch · Tự động khóa thẻ thợ Mai lên bảng Turn
      </div>
    </div>
  );
}

export function SignageVisual() {
  const menu = [
    { name: "Gel Manicure", price: "$35" },
    { name: "Dipping Powder", price: "$45" },
    { name: "Pedicure Spa", price: "$40" },
  ];
  return (
    <div className="rounded-3xl border border-line bg-surface p-5 shadow-xl shadow-ink/5">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <p className="text-sm font-bold text-ink">Menu Dịch Vụ</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-tint px-2.5 py-1 text-[11px] font-bold text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Đang chiếu
        </span>
      </div>
      <div className="mt-4 space-y-2">
        {menu.map((m) => (
          <div
            key={m.name}
            className="flex items-center justify-between rounded-xl border border-line bg-cream/50 px-3 py-2.5"
          >
            <span className="text-sm font-semibold text-ink">{m.name}</span>
            <span className="text-sm font-bold text-ink-soft">{m.price}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-brand-deep px-3.5 py-3 text-white">
        <div>
          <p className="text-xs font-bold text-gold-bright">COMBO GỢI Ý · -15%</p>
          <p className="text-sm font-semibold">Gel + Pedicure Spa</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-white/60 line-through">$75</p>
          <p className="text-lg font-extrabold text-gold-bright">$64</p>
        </div>
      </div>
      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-soft">
        <TrendingUp className="h-3.5 w-3.5 text-brand" />
        Tự động Upsell ngay tại ghế khách
      </p>
    </div>
  );
}

export function PayVisual() {
  return (
    <div className="rounded-3xl border border-line bg-surface p-5 shadow-xl shadow-ink/5">
      <div className="rounded-2xl bg-brand-deep p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-bright">
            Clover POS
          </span>
          <CreditCard className="h-5 w-5 text-white/70" />
        </div>
        <p className="mt-3 text-3xl font-extrabold tracking-tight">$128.00</p>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">
          <Check className="h-3.5 w-3.5 text-gold-bright" /> Đã duyệt · Approved
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {[
          { icon: BadgeCheck, label: "Nhận tiền Next-day" },
          { icon: ShieldCheck, label: "Không phí ẩn — minh bạch" },
          { icon: CreditCard, label: "Duyệt hồ sơ nhanh, phí thấp" },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 rounded-xl border border-line bg-cream/50 px-3 py-2"
          >
            <Icon className="h-4 w-4 text-brand" />
            <span className="text-xs font-semibold text-ink">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
