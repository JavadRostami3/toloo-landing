import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Brain02Icon, CodeIcon, MessageProgrammingIcon } from "@hugeicons/core-free-icons";
import { SectionBody, SectionLabel, SectionTitle, SurfaceCard } from "./ui/UiPrimitives";

export default function TaGptSpotlight() {
  const features = [
    {
      icon: Brain02Icon,
      text: "یادگیری مفهومی با راهنمایی تعاملی",
    },
    {
      icon: CodeIcon,
      text: "کمک به تمرین و درک بهتر برنامه‌نویسی",
    },
    {
      icon: MessageProgrammingIcon,
      text: "پاسخ‌گویی مرحله‌به‌مرحله به سؤال‌ها",
    },
  ];

  return (
    <section className="w-full bg-section ta-gpt-section">
      <div className="ta-gpt-shell max-w-[1440px] mx-auto">
        <SurfaceCard className="ta-gpt-card">
          <div className="ta-gpt-content" dir="rtl">
            <SectionLabel className="ta-gpt-label">محصولات هوشمند</SectionLabel>

            <SectionTitle className="ta-gpt-title">
              TA-GPT؛ همراهی هوشمند برای یادگیری عمیق‌تر
            </SectionTitle>

            <SectionBody className="ta-gpt-desc">
              TA-GPT یک دستیار آموزشی مبتنی بر هوش مصنوعی است که کمک می‌کند فقط جواب نگیرید؛
              مسیر فکر کردن، تمرین کردن و فهمیدن را هم بهتر ببینید. برای یادگیری برنامه‌نویسی و
              مفاهیم آموزشی، گفت‌وگو را به بخشی از فرایند یادگیری تبدیل می‌کند.
            </SectionBody>

            <div className="ta-gpt-features">
              {features.map(({ icon, text }) => (
                <div key={text} className="ta-gpt-feature">
                  <span className="ta-gpt-feature-icon">
                    <HugeiconsIcon icon={icon} size={22} color="#E5EEFF" strokeWidth={1.7} />
                  </span>
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <a
              href="https://ta-gpt.ir"
              target="_blank"
              rel="noreferrer"
              className="ui-btn-primary ta-gpt-cta font-kalameh"
            >
              <span className="ui-btn-inner">
                <span className="ui-btn-icon" style={{ transform: "rotate(180deg)" }}>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={24} color="white" strokeWidth={1.8} />
                </span>
                <span className="ui-btn-label">ورود به TA-GPT</span>
              </span>
            </a>
          </div>

          <div className="ta-gpt-visual">
            <div className="ta-gpt-image-shell">
              <Image
                src="/images/ta-gpt.png"
                alt="نمای موبایل سامانه TA-GPT"
                width={494}
                height={974}
                sizes="(max-width: 767px) 72vw, (max-width: 1200px) 34vw, 420px"
                className="ta-gpt-image"
              />
            </div>
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
}
