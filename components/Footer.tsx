import { HugeiconsIcon } from "@hugeicons/react";
import { InstagramIcon, Linkedin02Icon, NewTwitterIcon, TelegramIcon } from "@hugeicons/core-free-icons";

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
    twitter: <HugeiconsIcon icon={NewTwitterIcon} size={20} color="white" strokeWidth={1.6} />,
    linkedin: <HugeiconsIcon icon={Linkedin02Icon} size={20} color="white" strokeWidth={1.6} />,
    telegram: <HugeiconsIcon icon={TelegramIcon} size={20} color="white" strokeWidth={1.6} />,
    instagram: <HugeiconsIcon icon={InstagramIcon} size={20} color="white" strokeWidth={1.6} />,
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
