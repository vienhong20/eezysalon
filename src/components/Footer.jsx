import { Link } from "react-router-dom";
import { Gem, Phone, Mail, MapPin } from "lucide-react";
import { BRAND, CONTACT, CALENDLY_URL } from "../config";
import { products } from "../data/products";

const company = [
  { label: "Trang Chủ", to: "/" },
  { label: "Bảng Giá", to: "/pricing" },
  { label: "Về Chúng Tôi", to: "/about" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
                <Gem className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-ink">
                Eezy<span className="text-brand">Salon</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              Giải pháp All-In-One tối ưu vận hành tiệm nail: chia Turn, lễ tân
              AI, marketing Google 360 và POS Clover — thiết lập trực tiếp bởi
              Chuyên gia.
            </p>
            <div className="mt-5 space-y-2 text-sm text-ink-soft">
              <a
                href={`tel:${CONTACT.phone.replace(/[^\d]/g, "")}`}
                className="flex items-center gap-2 hover:text-brand"
              >
                <Phone className="h-4 w-4 text-brand" /> {CONTACT.phone}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 hover:text-brand"
              >
                <Mail className="h-4 w-4 text-brand" /> {CONTACT.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand" /> {CONTACT.area}
              </p>
            </div>
          </div>

          {/* products */}
          <div>
            <p className="text-sm font-bold text-ink">Hệ sinh thái</p>
            <ul className="mt-4 space-y-2.5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={p.href}
                    className="text-sm text-ink-soft transition-colors hover:text-brand"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* company */}
          <div>
            <p className="text-sm font-bold text-ink">Công ty</p>
            <ul className="mt-4 space-y-2.5">
              {company.map((c) => (
                <li key={c.to}>
                  <Link
                    to={c.to}
                    className="text-sm text-ink-soft transition-colors hover:text-brand"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  Đặt lịch tư vấn 1-1
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-ink-soft">
            © {new Date().getFullYear()} {BRAND}. Bảo lưu mọi quyền.
          </p>
          <div className="flex items-center gap-6 text-xs text-ink-soft">
            <a href="#" className="transition-colors hover:text-brand">
              Chính sách bảo mật
            </a>
            <a href="#" className="transition-colors hover:text-brand">
              Điều khoản sử dụng
            </a>
            <a href="#booking" className="transition-colors hover:text-brand">
              Liên hệ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
