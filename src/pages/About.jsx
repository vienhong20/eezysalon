import {
  Handshake,
  ShieldCheck,
  Layers,
  HeartHandshake,
} from "lucide-react";
import CTA from "../components/CTA";
import FadeIn from "../components/FadeIn";

const values = [
  {
    icon: Handshake,
    title: "Tư vấn trực tiếp 1-1",
    desc: "Không qua tổng đài viên. Bạn làm việc thẳng với Chuyên gia kiến trúc hệ thống.",
  },
  {
    icon: ShieldCheck,
    title: "Minh bạch tuyệt đối",
    desc: "Không phí ẩn, không cam kết suông. Mọi con số đều rõ ràng trước khi bạn quyết định.",
  },
  {
    icon: Layers,
    title: "Tư duy All-In-One",
    desc: "Mọi sản phẩm nói chuyện với nhau — chia turn, AI, marketing và thanh toán vận hành như một.",
  },
  {
    icon: HeartHandshake,
    title: "Tận tâm với người Việt",
    desc: "Thấu hiểu vận hành tiệm nail của cộng đồng người Việt tại Mỹ, từ chia turn tới khách quen.",
  },
];

const stats = [
  { value: "5+", label: "Salon hàng đầu đang vận hành" },
  { value: "1.000+", label: "Lượt khách xử lý mỗi ngày" },
  { value: "24/7", label: "Lễ tân AI trực điện thoại" },
  { value: "$500", label: "Giá trị quà tặng Google 360" },
];

export default function About() {
  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-tint blur-3xl" />
          <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-gold-soft/40 blur-3xl" />
        </div>
        <div className="mx-auto max-w-3xl px-5 pb-12 pt-16 text-center sm:px-8 lg:pt-20">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Về EezySalon
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
              Chuyên gia kiến trúc hệ thống cho tiệm nail
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">
              EezySalon không phải một tổng đài bán phần mềm. Chúng tôi là đội ngũ
              chuyên gia thiết lập trực tiếp từng hệ thống cho tiệm nail của người
              Việt tại Mỹ — từ thuật toán chia turn, lễ tân AI, marketing Google
              360 đến hệ thống thanh toán Clover.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* story */}
      <section className="border-y border-line bg-sand/60 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-5 px-5 text-base leading-relaxed text-ink-soft sm:px-8 sm:text-lg">
          <FadeIn>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Sinh ra từ chính sàn tiệm nail
            </h2>
          </FadeIn>
          <FadeIn delay={0.05}>
            <p>
              Chúng tôi hiểu nỗi đau của chủ tiệm: thợ cãi nhau vì chia turn, bỏ
              lỡ cuộc gọi đặt lịch, khách không tìm thấy tiệm trên Google, và phí
              quẹt thẻ "ăn mòn" lợi nhuận mỗi tháng.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p>
              Thay vì bán lẻ từng phần mềm rời rạc, chúng tôi xây một hệ sinh thái
              khép kín — và đích thân thiết lập tận nơi. Mỗi tiệm là một dự án
              riêng, được một chuyên gia đồng hành từ đầu đến cuối.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* values */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Giá trị cốt lõi
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Điều chúng tôi cam kết
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <FadeIn key={v.title} delay={i * 0.08}>
                  <div className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-6 shadow-sm">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-ink">{v.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="bg-brand-deep py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <FadeIn key={s.label} className="text-center">
                <p className="text-4xl font-black tracking-tight text-gold-bright sm:text-5xl">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-white/80">{s.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
