import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Background gradient — tall hero area with angled bottom */}
      <div
        className="absolute inset-x-0 top-0 -z-10"
        style={{
          height: 648,
          background: "linear-gradient(180deg, #0F172A 0%, #05070D 100%)",
          clipPath: "polygon(0 0, 100% 0, 100% 82%, 0 100%)",
        }}
      />

      <div className="max-w-[1440px] mx-auto px-[55px]">
        {/* Main content row */}
        <div className="hero-main-row" style={{ paddingTop: 40, gap: 40 }}>
          {/* Left visual area — Hero Slider */}
          <div
            className="hero-slider-col"
            style={{
              maxWidth: 750,
            }}
          >
            <HeroSlider />
          </div>

          {/* Right text content */}
          <div className="hero-text-col" style={{ paddingTop: 20 }}>
            {/* Title — Ayandeh-Bold responsive white */}
            <h1
              className="font-ayandeh font-bold text-white text-right"
              style={{ fontSize: "clamp(28px, 2.78vw, 40px)", lineHeight: 1.4 }}
            >
              طلوع؛ اکوسیستم آموزش، محصول و راهکار برای چالش‌های شما
            </h1>

            {/* Subtitle — Kalameh-Regular responsive white */}
            <p
              className="font-kalameh text-white text-right mt-6"
              style={{ fontSize: "clamp(16px, 1.67vw, 24px)", lineHeight: 1.65 }}
            >
              آموزش‌های حضوری و آنلاین برنامه‌نویسی، محصولات هوش مصنوعی مثل
              &laquo;معلم‌یار&raquo;، و اجرای سامانه‌های سفارشی برای شما
            </p>

            {/* Buttons row — RTL flex naturally starts from right */}
            <div className="flex items-center mt-8" style={{ gap: 16 }}>
              {/* Primary CTA — white bg */}
              <button
                className="flex items-center bg-white hover:shadow-md transition font-kalameh text-base text-black"
                style={{
                  height: 54,
                  borderRadius: 16,
                  padding: "0 20px",
                  gap: 8,
                }}
              >
                <span>مشاهده دوره‌ها</span>
                <div style={{ transform: "rotate(180deg)", display: "flex", alignItems: "center" }}>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={24} color="#1E3A8A" strokeWidth={1.8} />
                </div>
              </button>
              {/* Secondary — white 30% bg */}
              <button
                className="font-kalameh text-base text-white"
                style={{
                  height: 54,
                  borderRadius: 16,
                  padding: "0 20px",
                  background: "rgba(255,255,255,0.3)",
                }}
              >
                محصولات
              </button>
            </div>

            {/* Stats row */}
            <div className="flex mt-12" style={{ gap: "clamp(24px, 4vw, 60px)" }}>
              {[
                { value: "+100", label: "دانشجوی آکادمی" },
                { value: "+12", label: "پروژه/همکاری سازمانی" },
                { value: "97%", label: "رضایت کاربران" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <span
                    className="font-satoshi font-bold block text-primary-light"
                    style={{ fontSize: "clamp(32px, 3.33vw, 48px)" }}
                  >
                    {s.value}
                  </span>
                  <span
                    className="font-ayandeh block text-text-muted mt-1"
                    style={{ fontSize: 16 }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
