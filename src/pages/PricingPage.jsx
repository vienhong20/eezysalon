import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Pricing from "../components/Pricing";
import CTA from "../components/CTA";
import FadeIn from "../components/FadeIn";

const faqs = [
  {
    q: "Tôi có bị ràng buộc hợp đồng dài hạn không?",
    a: "Không. Phần mềm tính theo tháng, linh hoạt. Gói Ultimate chỉ cần bạn dùng dịch vụ Merchant Clover của chúng tôi.",
  },
  {
    q: 'Gói Ultimate "miễn phí phần mềm" hoạt động thế nào?',
    a: "Khi bạn dùng hệ thống thanh toán Clover của chúng tôi, bạn được MIỄN PHÍ phần mềm EezyTurn và TẶNG gói Google 360 Virtual Tour trị giá $500. Doanh thu của chúng tôi đến từ phí xử lý thẻ minh bạch.",
  },
  {
    q: "Phí Merchant / Clover có phí ẩn không?",
    a: "Không phí ẩn. Biểu phí minh bạch tuyệt đối và được trao đổi rõ ràng ngay trong buổi tư vấn 1-1 trước khi bạn quyết định.",
  },
  {
    q: "Ai sẽ thiết lập hệ thống cho tiệm của tôi?",
    a: "Chuyên gia kiến trúc hệ thống làm việc trực tiếp với bạn — không qua tổng đài viên. Khảo sát, cài đặt và đào tạo tận nơi.",
  },
];

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-line bg-surface px-5 shadow-sm">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-ink">{item.q}</span>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      {open && (
        <p className="pb-5 text-sm leading-relaxed text-ink-soft">{item.a}</p>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      {/* page hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-soft/40 blur-3xl" />
        </div>
        <div className="mx-auto max-w-3xl px-5 pb-4 pt-16 text-center sm:px-8 lg:pt-20">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Bảng giá minh bạch
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Đầu tư đúng cho tiệm nail của bạn
            </h1>
            <p className="mt-5 text-base text-ink-soft sm:text-lg">
              Linh hoạt từng phần — hoặc sở hữu trọn bộ hệ sinh thái gần như miễn
              phí khi đồng hành cùng dịch vụ Merchant của chúng tôi.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* pricing tiers */}
      <Pricing />

      {/* FAQ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <FadeIn className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Câu hỏi thường gặp
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Giải đáp nhanh
            </h2>
          </FadeIn>
          <div className="mt-10 space-y-3">
            {faqs.map((item) => (
              <FaqItem key={item.q} item={item} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
