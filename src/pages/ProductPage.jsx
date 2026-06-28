import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Check } from "lucide-react";
import { CALENDLY_URL } from "../config";
import { products, getProduct } from "../data/products";
import Button from "../components/Button";
import FadeIn from "../components/FadeIn";
import CTA from "../components/CTA";
import NotFound from "./NotFound";

export default function ProductPage({ slug }) {
  const product = getProduct(slug);
  if (!product) return <NotFound />;

  const {
    name,
    icon: Icon,
    Visual,
    heroTitle,
    heroSub,
    features,
    steps,
    benefits,
  } = product;

  const others = products.filter((p) => p.slug !== slug);

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-tint blur-3xl" />
          <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-gold-soft/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-14">
          {/* breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-ink-soft">
            <Link to="/" className="hover:text-brand">
              Trang Chủ
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium text-ink">Sản phẩm</span>
            <ChevronRight className="h-4 w-4" />
            <span className="font-semibold text-brand">{name}</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
            <FadeIn>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-bold text-brand shadow-sm">
                <Icon className="h-4.5 w-4.5" />
                {name}
              </span>
              <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {heroTitle}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                {heroSub}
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
                <Button as={Link} to="/pricing" variant="outline" size="lg">
                  Xem Bảng Giá
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-tint via-sand to-gold-soft/30 blur-sm" />
                <Visual />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ---------------- Features grid ---------------- */}
      <section className="border-y border-line bg-sand/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Tính năng nổi bật
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Mọi thứ {name} làm cho tiệm của bạn
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {features.map((f, i) => {
              const FIcon = f.icon;
              return (
                <FadeIn key={f.title} delay={i * 0.08}>
                  <div className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-6 shadow-sm">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                      <FIcon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-ink">{f.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Cách hoạt động
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Đơn giản trong 3 bước
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1}>
                <div className="relative h-full rounded-2xl border border-line bg-surface p-7 shadow-sm">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand text-lg font-black text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {s.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Benefits band ---------------- */}
      <section className="bg-brand-deep py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <FadeIn>
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Vì sao chủ tiệm chọn {name}
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {benefits.map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-3 rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-bright text-brand-deep">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium text-white/90">{b}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ---------------- Other products ---------------- */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeIn className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Hệ sinh thái EezySalon
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Khám phá các giải pháp khác
            </h2>
          </FadeIn>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((p) => {
              const PIcon = p.icon;
              return (
                <Link
                  key={p.slug}
                  to={p.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-tint text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <PIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink">{p.name}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-snug text-ink-soft">
                    {p.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Tìm hiểu
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* shared booking section */}
      <CTA />
    </>
  );
}
