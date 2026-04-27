import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { InstagramIcon, Linkedin02Icon, NewTwitterIcon, TelegramIcon } from "@hugeicons/core-free-icons";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="w-full bg-page border-t border-line" dir="rtl">
      <div className="max-w-[1440px] mx-auto footer-shell">
        <div className="footer-layout">
          {/* Right on desktop / second on mobile — 4-column link area */}
          <div className="footer-links-wrap">
            <div className="footer-links-grid">
              {/* Column 1 — no heading */}
              <div className="flex flex-col">
                <FooterLink>درباره ما</FooterLink>
                <FooterLink>تماس با ما</FooterLink>
                <FooterLink>فرصت‌های همکاری</FooterLink>
                <FooterLink>قوانین و شرایط</FooterLink>
                <FooterLink>حریم خصوصی</FooterLink>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col">
                <FooterHeading>راهکارهای سازمانی</FooterHeading>
                <FooterLink>نمونه‌کارها</FooterLink>
                <FooterLink>همکاری با سازمان‌ها</FooterLink>
                <FooterLink>ثبت درخواست پروژه</FooterLink>
                <FooterLink>دریافت مشاوره</FooterLink>
              </div>

              {/* Column 3 */}
              <div className="flex flex-col">
                <FooterHeading>محصولات</FooterHeading>
                <FooterLink>معلم‌یار</FooterLink>
                <FooterLink>امکانات معلم‌یار</FooterLink>
                <FooterLink>درخواست دمو</FooterLink>
                <FooterLink>ثبت سفارش</FooterLink>
                <FooterLink>پشتیبانی محصول</FooterLink>
              </div>

              {/* Column 4 */}
              <div className="flex flex-col">
                <FooterHeading>آکادمی</FooterHeading>
                <FooterLink>مشاهده دوره‌ها</FooterLink>
                <FooterLink>مسیرهای آموزشی</FooterLink>
                <FooterLink>وبینارها</FooterLink>
                <FooterLink>ورود به LMS</FooterLink>
                <FooterLink>سوالات متداول آکادمی</FooterLink>
              </div>
            </div>
          </div>

          {/* Left on desktop / first on mobile — logo + desc + email + social */}
          <div className="footer-brand">
            {/* Logo row */}
            <div className="footer-brand-row">
              <p
                className="font-sahel"
                style={{
                  flex: 1,
                  fontSize: 14.8,
                  lineHeight: "24px",
                  color: "#C3D2F0",
                  textAlign: "right",
                }}
              >
                طلوع یک اکوسیستم آموزشی و فناوری است که آموزش‌های برنامه‌نویسی، محصولات هوشمند
                و راهکارهای سفارشی سازمانی را در کنار هم ارائه می‌دهد.
              </p>
              <div className="relative flex-shrink-0" style={{ width: 75, height: 75 }}>
                <Image
                  src="/logo/Toloo-logo.png"
                  alt="لوگوی طلوع"
                  fill
                  style={{ objectFit: "contain" }}
                  sizes="75px"
                />
              </div>
            </div>

            {/* Email subscription */}
            <div className="footer-subscribe">
              <Input
                type="email"
                name="newsletterEmail"
                placeholder="ایمیل خود را وارد کنید"
                className="footer-subscribe-input"
                style={{
                  direction: "rtl",
                  fontFamily: "Sahel, Tahoma, sans-serif",
                }}
              />
              <button
                type="button"
                className="footer-subscribe-button"
                style={{
                  fontFamily: "Kalameh, Tahoma, sans-serif",
                }}
              >
                عضویت
              </button>
            </div>

            {/* Social icons */}
            <div className="footer-social" style={{ marginTop: 24 }}>
              <SocialIcon name="twitter" />
              <SocialIcon name="linkedin" />
              <SocialIcon name="telegram" />
              <SocialIcon name="instagram" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4
      className="font-sahel font-bold"
      style={{ fontSize: 15, lineHeight: "24px", letterSpacing: "1px", marginBottom: 16, textAlign: "right", color: "#EAF1FF" }}
    >
      {children}
    </h4>
  );
}

function FooterLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      className="font-sahel hover:opacity-80 transition-opacity block"
      style={{
        fontSize: 15,
        lineHeight: "24px",
        marginBottom: 8,
        textAlign: "right",
        color: "#BDCAEA",
        textDecoration: "none",
      }}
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
        background: "linear-gradient(180deg, rgba(99, 141, 255, 0.42) 0%, rgba(55, 76, 128, 0.45) 100%)",
        border: "1px solid rgba(148, 178, 255, 0.35)",
        padding: 1,
      }}
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ borderRadius: 10, backgroundColor: "#0C1224" }}
      >
        {icons[name]}
      </div>
    </div>
  );
}
