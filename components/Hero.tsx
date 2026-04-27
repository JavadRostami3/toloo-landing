import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import HeroSlider from "./HeroSlider";
import { GhostButton, PrimaryButton } from "./ui/UiPrimitives";

export default function Hero() {
  const MOBILE_HERO_BREAKPOINT = 1024;
  const [isMobileLayout, setIsMobileLayout] = useState(false);

  useEffect(() => {
    const syncLayout = () => {
      setIsMobileLayout(window.innerWidth < MOBILE_HERO_BREAKPOINT);
    };

    syncLayout();
    window.addEventListener("resize", syncLayout);
    return () => window.removeEventListener("resize", syncLayout);
  }, []);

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

      <div className="hero-shell max-w-[1440px] mx-auto">
        {isMobileLayout ? (
          <div className="hero-mobile-stack">
            <h1 className="hero-mobile-title font-ayandeh font-bold text-white">
              طلوع؛ اکوسیستم آموزش، محصول و راهکار برای چالش‌های شما
            </h1>

            <div className="hero-mobile-slider" style={{ maxWidth: 750 }}>
              <HeroSlider />
            </div>

            <p className="hero-mobile-desc font-kalameh" style={{ color: "#D3DDF7" }}>
              آموزش‌های حضوری و آنلاین برنامه‌نویسی، محصولات هوش مصنوعی مثل
              &laquo;معلم‌یار&raquo;، و اجرای سامانه‌های سفارشی برای شما
            </p>

            <div className="hero-mobile-cta">
              <PrimaryButton
                className="font-kalameh text-base"
                style={{
                  height: 56,
                  padding: "0 22px",
                  fontSize: 15,
                }}
              >
                <div className="ui-btn-icon" style={{ transform: "rotate(180deg)" }}>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={22} color="#FFFFFF" strokeWidth={1.8} />
                </div>
                <span className="ui-btn-label">مشاهده دوره‌ها</span>
              </PrimaryButton>
            </div>
          </div>
        ) : (
          <div className="hero-desktop-wrap">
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
                  style={{ fontSize: "clamp(29px, 2.85vw, 42px)", lineHeight: 1.42 }}
                >
                  طلوع؛ اکوسیستم آموزش، محصول و راهکار برای چالش‌های شما
                </h1>

                {/* Subtitle — Kalameh-Regular responsive white */}
                <p
                  className="font-kalameh text-white text-right mt-6"
                  style={{ fontSize: "clamp(17px, 1.72vw, 25px)", lineHeight: 1.7, color: "#D3DDF7" }}
                >
                  آموزش‌های حضوری و آنلاین برنامه‌نویسی، محصولات هوش مصنوعی مثل
                  &laquo;معلم‌یار&raquo;، و اجرای سامانه‌های سفارشی برای شما
                </p>

                {/* Buttons row — RTL flex naturally starts from right */}
                <div className="flex items-center mt-8" style={{ gap: 16 }}>
                  {/* Primary CTA — white bg */}
                  <PrimaryButton
                    className="font-kalameh text-base"
                    style={{
                      height: 60,
                      padding: "0 24px",
                      fontSize: 16,
                    }}
                  >
                    <div className="ui-btn-icon" style={{ transform: "rotate(180deg)" }}>
                      <HugeiconsIcon icon={ArrowRight01Icon} size={24} color="#FFFFFF" strokeWidth={1.8} />
                    </div>
                    <span className="ui-btn-label">مشاهده دوره‌ها</span>
                  </PrimaryButton>
                  {/* Secondary — white 30% bg */}
                  <GhostButton
                    className="font-kalameh text-base"
                    style={{
                      height: 60,
                      padding: "0 24px",
                      fontSize: 16,
                    }}
                  >
                    محصولات
                  </GhostButton>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
