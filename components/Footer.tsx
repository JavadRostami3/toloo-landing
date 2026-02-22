export default function Footer() {
  return (
    <footer className="w-full bg-page border-t border-line" style={{ height: 420 }}>
      <div
        className="max-w-[1440px] mx-auto flex justify-between"
        style={{ paddingTop: 60, paddingRight: 55, paddingLeft: 55 }}
        dir="rtl"
      >
        {/* Right — 4-column link area */}
        <div className="flex" style={{ gap: 30 }}>
          {/* Column 1 — no heading */}
          <div className="flex flex-col" style={{ width: 178 }}>
            <FooterLink>درباره ما</FooterLink>
            <FooterLink>تماس با ما</FooterLink>
            <FooterLink>فرصت‌های همکاری</FooterLink>
            <FooterLink>قوانین و شرایط</FooterLink>
            <FooterLink>حریم خصوصی</FooterLink>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col" style={{ width: 178 }}>
            <FooterHeading>راهکارهای سازمانی</FooterHeading>
            <FooterLink>نمونه‌کارها</FooterLink>
            <FooterLink>همکاری با سازمان‌ها</FooterLink>
            <FooterLink>ثبت درخواست پروژه</FooterLink>
            <FooterLink>دریافت مشاوره</FooterLink>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col" style={{ width: 178 }}>
            <FooterHeading>محصولات</FooterHeading>
            <FooterLink>معلم‌یار</FooterLink>
            <FooterLink>امکانات معلم‌یار</FooterLink>
            <FooterLink>درخواست دمو</FooterLink>
            <FooterLink>ثبت سفارش</FooterLink>
            <FooterLink>پشتیبانی محصول</FooterLink>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col" style={{ width: 178 }}>
            <FooterHeading>آکادمی</FooterHeading>
            <FooterLink>مشاهده دوره‌ها</FooterLink>
            <FooterLink>مسیرهای آموزشی</FooterLink>
            <FooterLink>وبینارها</FooterLink>
            <FooterLink>ورود به LMS</FooterLink>
            <FooterLink>سوالات متداول آکادمی</FooterLink>
          </div>
        </div>

        {/* Left — logo + desc + email + social */}
        <div className="flex flex-col" style={{ width: 417 }}>
          {/* Logo row */}
          <div className="flex items-start" style={{ gap: 16 }}>
            <p
              className="font-sahel text-white flex-1"
              style={{ fontSize: 14.8, lineHeight: "24px", textAlign: "right" }}
            >
              طلوع یک اکوسیستم آموزشی و فناوری است که آموزش‌های برنامه‌نویسی، محصولات هوشمند
              و راهکارهای سفارشی سازمانی را در کنار هم ارائه می‌دهد.
            </p>
            <div
              className="flex-shrink-0 bg-surface-2 border border-line"
              style={{ width: 75, height: 75, borderRadius: 12 }}
            />
          </div>

          {/* Email subscription */}
          <div
            className="relative overflow-hidden"
            style={{
              marginTop: 24,
              height: 56,
              borderRadius: 32,
              background: "#111827",
            }}
          >
            <input
              type="email"
              name="newsletterEmail"
              placeholder="ایمیل خود را وارد کنید"
              className="w-full h-full bg-transparent text-white font-sahel outline-none"
              style={{
                paddingRight: 100,
                paddingLeft: 20,
                fontSize: 14,
                borderRadius: 32,
                direction: "rtl",
              }}
            />
            <button
              className="absolute flex items-center justify-center font-kalameh text-white bg-primary"
              style={{
                right: 4,
                top: 4,
                width: 88,
                height: 48,
                borderRadius: 64,
                fontSize: 15,
              }}
            >
              عضویت
            </button>
          </div>

          {/* Social icons */}
          <div className="flex" style={{ marginTop: 24, gap: 6 }}>
            <SocialIcon name="twitter" />
            <SocialIcon name="linkedin" />
            <SocialIcon name="telegram" />
            <SocialIcon name="instagram" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4
      className="font-sahel font-bold text-white"
      style={{ fontSize: 15, lineHeight: "24px", letterSpacing: "1px", marginBottom: 16, textAlign: "right" }}
    >
      {children}
    </h4>
  );
}

function FooterLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      className="font-sahel text-white hover:opacity-80 transition-opacity block"
      style={{ fontSize: 15, lineHeight: "24px", marginBottom: 8, textAlign: "right" }}
    >
      {children}
    </a>
  );
}

function SocialIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    twitter: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 4L10.5 12.5M10.5 12.5L4 20H6L12 14L17 20H20L13.5 11.5M10.5 12.5L13.5 11.5M13.5 11.5L20 4H17L12 10L7 4H4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    linkedin: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M7 10V17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 13V10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 13C11 11 13 10 14.5 10C16 10 17 11 17 13V17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 17V13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="7" cy="7" r="1" fill="white"/>
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="1.5"/>
      </svg>
    ),
    telegram: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M21 3L10 14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 3L14 21L10 14L3 11L21 3Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    instagram: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="1.5"/>
        <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="1.5"/>
        <circle cx="18" cy="6" r="1" fill="white"/>
      </svg>
    ),
  };

  return (
    <div
      className="flex items-center justify-center cursor-pointer"
      style={{
        width: 41,
        height: 41,
        borderRadius: 10,
        background: "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, #808080 50%, rgba(255,255,255,0.2) 100%)",
        padding: 1,
      }}
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ borderRadius: 10, backgroundColor: "#140D25" }}
      >
        {icons[name]}
      </div>
    </div>
  );
}
