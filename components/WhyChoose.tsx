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
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#1E3A8A" strokeWidth="1.5"/>
            <circle cx="12" cy="12" r="5" stroke="#1E3A8A" strokeWidth="1.5"/>
            <path d="M22 12H17" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        );
      case "route":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="18" cy="6" r="4" stroke="#1E3A8A" strokeWidth="1.5"/>
            <circle cx="5" cy="19" r="3" stroke="#1E3A8A" strokeWidth="1.5"/>
            <path d="M16 9C14 13 10 15 8 17" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        );
      case "support":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12V17" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M19 14H17C16.4477 14 16 14.4477 16 15V18C16 18.5523 16.4477 19 17 19H19C19.5523 19 20 18.5523 20 18V14Z" stroke="#1E3A8A" strokeWidth="1.5"/>
            <path d="M5 14H7C7.55228 14 8 14.4477 8 15V18C8 18.5523 7.55228 19 7 19H5C4.44772 19 4 18.5523 4 18V14Z" stroke="#1E3A8A" strokeWidth="1.5"/>
            <path d="M19 17C19 20 16 21 13 21" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        );
      case "mortarboard":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M2 8L12 3L22 8L12 13L2 8Z" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 11V17L12 20L18 17V11" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M19 9.5V16.5" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        );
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
