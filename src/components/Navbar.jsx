import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, Gem, ArrowRight } from "lucide-react";
import { CALENDLY_URL } from "../config";
import { products } from "../data/products";

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors hover:text-brand ${
    isActive ? "text-brand" : "text-ink-soft"
  }`;

function Logo() {
  return (
    <Link to="/" className="flex flex-shrink-0 items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white shadow-sm">
        <Gem className="h-5 w-5" />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-ink">
        Eezy<span className="text-brand">Salon</span>
      </span>
    </Link>
  );
}

function ProductRow({ product, onClick }) {
  const { name, short, icon: Icon, href } = product;
  return (
    <Link
      to={href}
      onClick={onClick}
      className="group/item flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-brand-tint/60"
    >
      <span className="mt-0.5 grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-brand-tint text-brand shadow-sm transition-colors group-hover/item:bg-white">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-base font-semibold text-ink transition-colors group-hover/item:text-brand">
          {name}
        </p>
        <p className="mt-0.5 text-sm leading-snug text-ink-soft">{short}</p>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile drawer
  const [prodOpen, setProdOpen] = useState(false); // mobile "Sản Phẩm" accordion
  const { pathname } = useLocation();

  const onProductPage = products.some((p) => p.href === pathname);

  const close = () => {
    setOpen(false);
    setProdOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/80 backdrop-blur-md">
      <nav className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Logo />

          {/* ---------------- Desktop nav ---------------- */}
          <div className="hidden h-full items-center gap-8 md:flex">
            <NavLink to="/" end className={navLinkClass}>
              Trang Chủ
            </NavLink>

            {/* Sản Phẩm — mega dropdown (mở khi hover hoặc focus bàn phím) */}
            <div className="group relative flex h-full items-center">
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-brand focus:text-brand focus:outline-none ${
                  onProductPage ? "text-brand" : "text-ink-soft"
                }`}
                aria-haspopup="true"
              >
                Sản Phẩm
                <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
              </button>

              {/* pt-3 tạo "cầu nối" trong suốt để hover không bị ngắt */}
              <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="w-[360px] overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-xl shadow-ink/10">
                  {products.map((p) => (
                    <ProductRow key={p.slug} product={p} />
                  ))}
                </div>
              </div>
            </div>

            <NavLink to="/pricing" className={navLinkClass}>
              Bảng Giá
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              Về Chúng Tôi
            </NavLink>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Đặt Lịch Tư Vấn
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface text-ink md:hidden"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* ---------------- Mobile drawer ---------------- */}
      {open && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-line bg-cream px-4 py-4 md:hidden">
          <Link
            to="/"
            onClick={close}
            className="block rounded-xl px-3 py-3 text-base font-semibold text-ink transition-colors hover:bg-sand"
          >
            Trang Chủ
          </Link>

          {/* Sản Phẩm — accordion (tap để mở, thân thiện cảm ứng) */}
          <div className="rounded-xl">
            <button
              onClick={() => setProdOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-semibold text-ink transition-colors hover:bg-sand"
              aria-expanded={prodOpen}
            >
              Sản Phẩm
              <ChevronDown
                className={`h-5 w-5 text-ink-soft transition-transform duration-300 ${
                  prodOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {prodOpen && (
              <div className="mt-1 space-y-1 border-l-2 border-brand-tint pl-2">
                {products.map((p) => (
                  <ProductRow key={p.slug} product={p} onClick={close} />
                ))}
              </div>
            )}
          </div>

          <Link
            to="/pricing"
            onClick={close}
            className="block rounded-xl px-3 py-3 text-base font-semibold text-ink transition-colors hover:bg-sand"
          >
            Bảng Giá
          </Link>
          <Link
            to="/about"
            onClick={close}
            className="block rounded-xl px-3 py-3 text-base font-semibold text-ink transition-colors hover:bg-sand"
          >
            Về Chúng Tôi
          </Link>

          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-brand-dark"
          >
            Đặt Lịch Tư Vấn 1-1
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      )}
    </header>
  );
}
