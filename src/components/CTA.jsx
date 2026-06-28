import { useState } from "react";
import {
  CalendarCheck,
  Phone,
  Mail,
  Check,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { CALENDLY_URL, CONTACT } from "../config";
import Button from "./Button";
import FadeIn from "./FadeIn";

const perks = [
  "Tư vấn 1-1 trực tiếp với Chuyên gia kiến trúc hệ thống",
  "Khảo sát & thiết lập tận nơi cho tiệm",
  "Không ràng buộc, không phí ẩn",
];

/* ---------------------------------------------------------------
   Booking card.

   To embed the REAL Calendly inline widget instead of the
   placeholder, set CALENDLY_URL in src/config.js, then replace the
   dashed placeholder below with:

     useEffect(() => {
       const s = document.createElement("script");
       s.src = "https://assets.calendly.com/assets/external/widget.js";
       s.async = true;
       document.body.appendChild(s);
     }, []);

     <div
       className="calendly-inline-widget"
       data-url={CALENDLY_URL}
       style={{ minWidth: "320px", height: "640px" }}
     />
--------------------------------------------------------------- */
function BookingCard() {
  const [form, setForm] = useState({ salon: "", phone: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    // Placeholder handler — wire this to your CRM / email / webhook.
    setSent(true);
  };

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 shadow-2xl shadow-brand-deep/30 sm:p-8">
      <h3 className="text-xl font-extrabold tracking-tight text-ink">
        Đặt lịch tư vấn miễn phí
      </h3>
      <p className="mt-1.5 text-sm text-ink-soft">
        Chọn khung giờ phù hợp — gặp trực tiếp Chuyên gia, không qua tổng đài.
      </p>

      {/* Calendly placeholder */}
      <div className="mt-5 rounded-2xl border-2 border-dashed border-brand/30 bg-brand-tint/40 px-5 py-7 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">
          <CalendarCheck className="h-6 w-6" />
        </span>
        <p className="mt-3 text-sm font-semibold text-ink">
          Lịch Calendly hiển thị tại đây
        </p>
        <p className="mt-1 text-xs text-ink-soft">
          (Gắn link Calendly trong <code className="font-mono">config.js</code>)
        </p>
        <Button
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          className="mt-4 w-full"
        >
          Mở Lịch Đặt Hẹn
          <ArrowRight className="h-4.5 w-4.5" />
        </Button>
      </div>

      {/* divider */}
      <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-ink-soft">
        <span className="h-px flex-1 bg-line" />
        hoặc để lại số điện thoại
        <span className="h-px flex-1 bg-line" />
      </div>

      {/* lead form */}
      {sent ? (
        <div className="flex items-center gap-3 rounded-2xl bg-brand-tint px-4 py-4 text-brand">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <p className="text-sm font-semibold">
            Đã nhận thông tin! Chuyên gia sẽ gọi lại cho bạn trong thời gian sớm
            nhất.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            name="salon"
            value={form.salon}
            onChange={onChange}
            required
            placeholder="Tên tiệm nail của bạn"
            className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={onChange}
            required
            placeholder="Số điện thoại"
            className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          <Button as="button" type="submit" size="lg" className="w-full">
            Yêu Cầu Gọi Lại
          </Button>
          <p className="text-center text-xs text-ink-soft">
            Chúng tôi tôn trọng quyền riêng tư của bạn. Không spam.
          </p>
        </form>
      )}
    </div>
  );
}

export default function CTA() {
  return (
    <section id="booking" className="relative overflow-hidden bg-brand-deep">
      {/* decorative glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
        {/* Pitch */}
        <FadeIn>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-gold-bright">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
            Tư vấn trực tiếp 1-1
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Sẵn sàng nâng cấp tiệm nail của bạn?
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Chúng tôi không làm qua tổng đài viên. Mọi tiệm nail đều được tư vấn
            trực tiếp 1-1 với Chuyên gia kiến trúc hệ thống.
          </p>

          <ul className="mt-7 space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/90">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-bright text-brand-deep">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="text-sm font-medium">{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            <a
              href={`tel:${CONTACT.phone.replace(/[^\d]/g, "")}`}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <Phone className="h-4 w-4 text-gold-bright" />
              {CONTACT.phone}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <Mail className="h-4 w-4 text-gold-bright" />
              {CONTACT.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold-bright" />
              {CONTACT.area}
            </span>
          </div>
        </FadeIn>

        {/* Booking card */}
        <FadeIn delay={0.12}>
          <BookingCard />
        </FadeIn>
      </div>
    </section>
  );
}
