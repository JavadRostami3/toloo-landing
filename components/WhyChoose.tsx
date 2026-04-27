import { HugeiconsIcon } from "@hugeicons/react";
import { CustomerService01Icon, GraduateMaleIcon, Route02Icon, Target02Icon } from "@hugeicons/core-free-icons";
import { IconBadge, SectionBody, SectionTitle, SurfaceCard } from "./ui/UiPrimitives";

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
        return <HugeiconsIcon icon={Target02Icon} size={24} color="#E8F0FF" strokeWidth={1.7} />;
      case "route":
        return <HugeiconsIcon icon={Route02Icon} size={24} color="#E8F0FF" strokeWidth={1.7} />;
      case "support":
        return <HugeiconsIcon icon={CustomerService01Icon} size={24} color="#E8F0FF" strokeWidth={1.7} />;
      case "mortarboard":
        return <HugeiconsIcon icon={GraduateMaleIcon} size={24} color="#E8F0FF" strokeWidth={1.7} />;
      default:
        return null;
    }
  };

  return (
    <section className="w-full bg-section whychoose-section">
      <div className="whychoose-shell max-w-[1440px] mx-auto">
        {/* Section header — centered */}
        <div className="whychoose-head flex flex-col items-center">
          <SectionTitle className="text-center whychoose-main-title" style={{ letterSpacing: "-0.6px" }}>
            چرا طلوع را انتخاب کنید؟
          </SectionTitle>
          <SectionBody className="text-center whychoose-main-desc">
            ما فقط آموزش نمی‌دهیم؛ مسیر یادگیری، محصول و اجرای واقعی را در کنار هم ارائه می‌کنیم.
          </SectionBody>
        </div>

        {/* 2x2 grid — 1330px wide, gap=24px */}
        <div className="whychoose-grid">
          {cards.map((card) => (
            <SurfaceCard
              key={card.title}
              className="whychoose-card"
              style={{ padding: "clamp(22px, 3vw, 34px)", minHeight: "clamp(250px, 25vw, 303px)" }}
            >
              {/* Icon circle — 96x96 glassmorphism */}
              <IconBadge
                className="whychoose-icon"
                style={{
                  marginBottom: 20,
                  float: "right",
                }}
              >
                {renderIcon(card.icon)}
              </IconBadge>

              {/* Text content */}
              <div className="whychoose-card-content" style={{ paddingTop: 98 }}>
                <h3
                  className="ui-title text-right"
                  style={{ fontSize: "clamp(21px, 2.2vw, 24px)", lineHeight: "clamp(32px, 3vw, 34px)", marginBottom: 10 }}
                >
                  {card.title}
                </h3>
                <p
                  className="font-kalameh text-right whitespace-pre-line"
                  style={{ fontSize: "clamp(15px, 1.5vw, 17px)", lineHeight: "clamp(27px, 2.3vw, 30px)", color: "#C4D2EF" }}
                >
                  {card.desc}
                </p>
              </div>
            </SurfaceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
