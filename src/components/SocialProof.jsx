import { Gem, Crown, Flower2, Sparkle, Star } from "lucide-react";
import FadeIn from "./FadeIn";

// 5 placeholder salon "logos" — swap each for a real <img> when available.
const salons = [
  { name: "Luxe Nails & Spa", icon: Gem },
  { name: "Diamond Nail Bar", icon: Sparkle },
  { name: "Rosé Beauty Lounge", icon: Flower2 },
  { name: "Saigon Nails", icon: Crown },
  { name: "Crystal Studio", icon: Star },
];

export default function SocialProof() {
  return (
    <section className="border-y border-line bg-sand/60">
      <div className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-8">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Được tin dùng bởi
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-lg font-semibold leading-relaxed text-ink sm:text-xl">
            Hệ thống đang vận hành mượt mà, xử lý{" "}
            <span className="text-brand">hàng ngàn lượt khách mỗi ngày</span> tại{" "}
            <span className="text-brand">5 Salon hàng đầu</span> ở khu vực của
            bạn.
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-9 grid grid-cols-2 items-center gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {salons.map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="group flex items-center justify-center gap-2.5 opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                title={`Logo: ${name}`}
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-tint text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-sm font-bold tracking-tight text-ink">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
