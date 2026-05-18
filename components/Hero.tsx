import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import HeroSlider from "./HeroSlider";
import { GhostButton, PrimaryButton } from "./ui/UiPrimitives";

export default function Hero() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Background gradient - tall hero area with angled bottom */}
      <div
        className="absolute inset-x-0 top-0 -z-10"
        style={{
          height: 648,
          background: "linear-gradient(180deg, #0F172A 0%, #05070D 100%)",
          clipPath: "polygon(0 0, 100% 0, 100% 82%, 0 100%)",
        }}
      />

      <div className="hero-shell max-w-[1440px] mx-auto">
        <div className="hero-layout">
          <h1 className="hero-title font-ayandeh font-bold text-white">
            طلوع؛ اکوسیستم آموزش، محصول و راهکار برای چالش‌های شما
          </h1>

          <div className="hero-slider-slot">
            <HeroSlider />
          </div>

          <p className="hero-description font-kalameh text-white" style={{ color: "#D3DDF7" }}>
            آموزش‌های حضوری و آنلاین برنامه‌نویسی، محصولات هوش مصنوعی مثل «معلم‌یار»، و اجرای سامانه‌های سفارشی برای شما
          </p>

          <div className="hero-actions">
            <PrimaryButton className="hero-primary-cta font-kalameh text-base">
              <div className="ui-btn-icon" style={{ transform: "rotate(180deg)" }}>
                <HugeiconsIcon icon={ArrowRight01Icon} size={24} color="#FFFFFF" strokeWidth={1.8} />
              </div>
              <span className="ui-btn-label">مشاهده دوره‌ها</span>
            </PrimaryButton>

            <GhostButton className="hero-secondary-cta font-kalameh text-base">
              محصولات
            </GhostButton>
          </div>
        </div>
      </div>
    </section>
  );
}

