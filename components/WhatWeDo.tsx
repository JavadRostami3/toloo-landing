import { HugeiconsIcon } from "@hugeicons/react";
import { ClipboardIcon, ComputerIcon, GraduateMaleIcon } from "@hugeicons/core-free-icons";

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
        return <HugeiconsIcon icon={ClipboardIcon} size={24} color="#1E3A8A" strokeWidth={1.5} />;
      case "pc-case":
        return <HugeiconsIcon icon={ComputerIcon} size={24} color="#1E3A8A" strokeWidth={1.5} />;
      case "mortarboard":
        return <HugeiconsIcon icon={GraduateMaleIcon} size={24} color="#1E3A8A" strokeWidth={1.5} />;
      default:
        return null;
    }
  };

  return (
    <section className="w-full bg-section">
      {/* Section starts at y=648.75 in design, h=384 */}
      <div className="max-w-[1440px] mx-auto px-[55px]" style={{ paddingTop: 40, paddingBottom: 40 }}>
        {/* 3-column grid, gap=24px between cards */}
        <div className="grid grid-cols-3" style={{ gap: 24 }}>
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-card-bg border border-line"
              style={{ borderRadius: 24, padding: 40, height: 384 }}
            >
              {/* Icon circle — 96x96 with glassmorphism */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  background: "rgba(59,130,246,0.14)",
                  border: "1px solid rgba(96,165,250,0.25)",
                  boxShadow: "0 8px 18px rgba(0,0,0,0.2)",
                  backdropFilter: "blur(1.5px)",
                  marginBottom: 32,
                }}
              >
                {renderIcon(card.icon)}
              </div>
              {/* Title — Kalameh-Regular 18.9px, lh28, ls -0.2 */}
              <h3
                className="font-kalameh font-normal text-dark text-right"
                style={{ fontSize: 19, lineHeight: "28px", letterSpacing: "-0.2px", marginBottom: 12 }}
              >
                {card.title}
              </h3>
              {/* Description — Kalameh-Regular 16px, ls -0.2 */}
              <p
                className="font-kalameh font-normal text-text-body text-right"
                style={{ fontSize: 16, lineHeight: "27px", letterSpacing: "-0.2px" }}
              >
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
