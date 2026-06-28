import { Link } from "react-router-dom";
import { Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="text-7xl font-black tracking-tight text-brand">404</p>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
        Không tìm thấy trang
      </h1>
      <p className="mt-3 text-base text-ink-soft">
        Trang bạn tìm có thể đã được chuyển hoặc không tồn tại.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
      >
        <Home className="h-4 w-4" />
        Về Trang Chủ
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
