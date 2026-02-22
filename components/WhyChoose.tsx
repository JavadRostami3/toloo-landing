import { HugeiconsIcon } from "@hugeicons/react";
import { CustomerService01Icon, GraduateMaleIcon, Route02Icon, Target02Icon } from "@hugeicons/core-free-icons";

export default function WhyChoose() {
  const cards = [
    {
      icon: "target",
      title: "تمرکز بر کاربرد واقعی",
      desc: "دوره‌ها و محصولات ما بر اساس نیاز واقعی کاربران و بازار طراحی می‌شوند تا خروجی شما قابل استفاده و عملی باشد.",
    },
    {
      icon: "route",
      title: "مسیر یادگیری ساختاریافته",
      desc: "در آکادمی طلوع، آموزش‌ها به‌صورت مرحله‌ای و هدفمند طراحی شده‌اند تا از شروع تا رسیدن به مهارت قابل استفاده پیش بروید، نه فقط یادگیری تئوری.",
    },
    {
      icon: "support",
      title: "پشتیبانی و همراهی در مسیر",
      desc: "چه دانشجو باشید، چه معلم یا سازمان\nدر طول مسیر تنها نمی‌مانید و پشتیبانی بخشی از فرآیند کار ماست.",
    },
    {
      icon: "mortarboard",
      title: "ترکیب آموزش + محصول + اجرا",
      desc: "طلوع یک اکوسیستم کامل است؛ هم آموزش می‌دهد، هم محصول می‌سازد، و هم راهکار سفارشی برای سازمان‌ها اجرا می‌کند.",
    },
  ];

  const renderIcon = (type: string) => {
    switch (type) {
      case "target":
        return <HugeiconsIcon icon={Target02Icon} size={24} color="#1E3A8A" strokeWidth={1.5} />;
      case "route":
        return <HugeiconsIcon icon={Route02Icon} size={24} color="#1E3A8A" strokeWidth={1.5} />;
      case "support":
        return <HugeiconsIcon icon={CustomerService01Icon} size={24} color="#1E3A8A" strokeWidth={1.5} />;
      case "mortarboard":
        return <HugeiconsIcon icon={GraduateMaleIcon} size={24} color="#1E3A8A" strokeWidth={1.5} />;
      default:
        return null;
    }
  };

  return (
    <section className="w-full bg-section" style={{ minHeight: 883 }}>
      <div className="max-w-[1440px] mx-auto px-[55px]" style={{ paddingTop: 40 }}>
        {/* Section header — centered */}
        <div className="flex flex-col items-center" style={{ marginBottom: 63 }}>
          <h2
            className="font-kalameh font-normal text-center text-dark"
            style={{ fontSize: 40, lineHeight: "54px", letterSpacing: "-1.92px" }}
          >
            چرا طلوع را انتخاب کنید؟
          </h2>
          <p
            className="font-opensans text-center text-text-body"
            style={{ fontSize: 20, lineHeight: "32px", marginTop: 24 }}
          >
            ما فقط آموزش نمی‌دهیم؛ مسیر یادگیری، محصول و اجرای واقعی را در کنار هم ارائه می‌کنیم.
          </p>
        </div>

        {/* 2x2 grid — 1330px wide, gap=24px */}
        <div
          className="grid grid-cols-2"
          style={{ gap: 24 }}
        >
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-card-bg border border-line"
              style={{ borderRadius: 24, padding: 40, height: 303 }}
            >
              {/* Icon circle — 96x96 glassmorphism */}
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
                  float: "right",
                }}
              >
                {renderIcon(card.icon)}
              </div>

              {/* Text content */}
              <div style={{ paddingTop: 128 }}>
                <h3
                  className="font-kalameh font-normal text-dark text-right"
                  style={{ fontSize: 19, lineHeight: "28px", letterSpacing: "-0.2px", marginBottom: 12 }}
                >
                  {card.title}
                </h3>
                <p
                  className="font-kalameh font-normal text-text-body text-right whitespace-pre-line"
                  style={{ fontSize: 16, lineHeight: "27px", letterSpacing: "-0.2px" }}
                >
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
