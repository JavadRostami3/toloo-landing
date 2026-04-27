import { HugeiconsIcon } from "@hugeicons/react";
import { ClipboardIcon, ComputerIcon, GraduateMaleIcon } from "@hugeicons/core-free-icons";
import { SurfaceCard } from "./ui/UiPrimitives";

export default function WhatWeDo() {
  const cards = [
    {
      icon: "clipboard", // iconoir:clipboard
      title: "سامانه‌های سفارشی و پروژه‌های سازمانی",
      desc: "طلوع برای سازمان‌ها و دانشگاه‌ها راهکارهای اختصاصی طراحی و اجرا می‌کند. از تحلیل نیاز تا پیاده‌سازی و پشتیبانی، پروژه‌ها به‌صورت ساختاریافته انجام می‌شوند و خروجی به شکل یک سامانه قابل استفاده تحویل داده می‌شود؛ مثل سامانه ثبت‌نام استعداد درخشان دانشگاه مازندران",
    },
    {
      icon: "pc-case", // iconoir:pc-case
      title: "محصولات دیجیتال و هوش مصنوعی",
      desc: "طلوع محصولات دیجیتال می‌سازد که کارهای روزمره را سریع‌تر و دقیق‌تر انجام دهند. «معلم‌یار» نمونه‌ای از این محصولات است: دستیار هوش مصنوعی برای معلم‌ها که به تولید محتوا، طراحی تمرین و آماده‌سازی مطالب آموزشی کمک می‌کند و برای عموم قابل سفارش است.",
    },
    {
      icon: "mortarboard", // mortarboard-01
      title: "آموزش‌های برنامه‌نویسی (حضوری و آنلاین)",
      desc: "آکادمی طلوع مسیرهای یادگیری برنامه‌نویسی را به‌صورت حضوری و آنلاین ارائه می‌دهد. دوره‌ها تمرین‌محور و مرحله‌ای هستند تا از شروع تا رسیدن به مهارت قابل استفاده پیش بروید. همچنین با LMS و وبیارها، یادگیری شما قابل پیگیری و منعطف می‌شود.",
    },
  ];

  const renderIcon = (type: string) => {
    switch (type) {
      case "clipboard":
        return <HugeiconsIcon icon={ClipboardIcon} size={24} color="#E8F0FF" strokeWidth={1.7} />;
      case "pc-case":
        return <HugeiconsIcon icon={ComputerIcon} size={24} color="#E8F0FF" strokeWidth={1.7} />;
      case "mortarboard":
        return <HugeiconsIcon icon={GraduateMaleIcon} size={24} color="#E8F0FF" strokeWidth={1.7} />;
      default:
        return null;
    }
  };

  return (
    <section className="w-full bg-section">
      {/* Section starts at y=648.75 in design, h=384 */}
      <div
        className="max-w-[1440px] mx-auto px-[55px]"
        style={{
          paddingTop: "clamp(20px, 3.5vw, 40px)",
          paddingBottom: "clamp(20px, 3.5vw, 40px)",
          paddingRight: "clamp(16px, 3.8vw, 55px)",
          paddingLeft: "clamp(16px, 3.8vw, 55px)",
        }}
      >
        {/* 3-column grid, gap=24px between cards */}
        <div className="whatwedo-grid" style={{ gap: 24 }}>
          {cards.map((card) => (
            <SurfaceCard
              key={card.title}
              style={{
                padding: "clamp(20px, 3vw, 34px)",
                minHeight: "clamp(300px, 38vw, 384px)",
                borderRadius: 18,
                background: "#132042",
                border: "1px solid rgba(180, 203, 255, 0.55)",
                boxShadow: "none",
              }}
            >
              {/* Flat icon circle */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 999,
                  background: "#24406f",
                  border: "1px solid rgba(169, 198, 255, 0.65)",
                  boxShadow: "none",
                  marginBottom: 26,
                }}
              >
                {renderIcon(card.icon)}
              </div>
              {/* Title — Kalameh-Regular 18.9px, lh28, ls -0.2 */}
              <h3
                className="font-kalameh text-right ui-title"
                style={{ fontSize: 24, lineHeight: "35px", marginBottom: 12 }}
              >
                {card.title}
              </h3>
              {/* Description — Kalameh-Regular 16px, ls -0.2 */}
              <p
                className="font-kalameh text-right"
                style={{ fontSize: 17, lineHeight: "30px", color: "#C3D0EF" }}
              >
                {card.desc}
              </p>
            </SurfaceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
