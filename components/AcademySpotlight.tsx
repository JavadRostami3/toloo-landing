import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  BookmarkCheckIcon,
  ComputerCheckIcon,
  Message02Icon,
} from "@hugeicons/core-free-icons";
import {
  PrimaryButton,
  SectionBody,
  SectionLabel,
  SectionTitle,
  SurfaceCard,
} from "./ui/UiPrimitives";

export default function AcademySpotlight() {
  const features = [
    {
      icon: <HugeiconsIcon icon={BookmarkCheckIcon} size={24} color="#E5EEFF" strokeWidth={1.7} />,
      text: "دوره‌های حضوری و آنلاین با مسیر مشخص",
    },
    {
      icon: <HugeiconsIcon icon={ComputerCheckIcon} size={24} color="#E5EEFF" strokeWidth={1.7} />,
      text: "پیگیری پیشرفت و یادگیر با lms طلوع",
    },
    {
      icon: <HugeiconsIcon icon={Message02Icon} size={24} color="#E5EEFF" strokeWidth={1.7} />,
      text: "وبیارهای تخصصی و جلسات تکمیلی",
    },
  ];

  return (
    <section className="w-full bg-section">
      <div
        className="max-w-[1440px] mx-auto"
        style={{
          paddingTop: "clamp(22px, 4vw, 40px)",
          paddingBottom: "clamp(28px, 5vw, 56px)",
          paddingRight: "clamp(16px, 3.8vw, 55px)",
          paddingLeft: "clamp(16px, 3.8vw, 55px)",
        }}
      >
        <div className="flex flex-col min-[768px]:flex-row items-start" style={{ gap: "clamp(18px, 2.2vw, 30px)" }}>
          {/* Visual area */}
          <div className="hidden min-[768px]:flex min-[768px]:w-[46%] min-[1280px]:w-[560px] order-2" style={{ gap: 16 }}>
            {/* Main image (tablet/desktop) */}
            <div
              className="relative overflow-hidden w-full xl:flex-1"
              style={{
                borderRadius: 24,
                minHeight: "clamp(280px, 45vw, 500px)",
              }}
            >
              <Image
                src="/images/academy-big.png"
                alt="فضای آموزشی آکادمی طلوع"
                fill
                sizes="(max-width: 1024px) 100vw, 398px"
                className="object-contain min-[1280px]:object-cover"
                priority={false}
              />
            </div>

            {/* Column 2: Stats + small image (desktop only) */}
            <div className="hidden min-[1280px]:flex flex-col" style={{ width: 215, gap: 18 }}>
              <SurfaceCard className="flex flex-col items-center justify-center" style={{ width: 215, height: 225, borderRadius: 24 }}>
                <HugeiconsIcon icon={BookOpen01Icon} size={34} color="#93C5FD" strokeWidth={1.8} />
                <span className="font-satoshi font-bold text-white" style={{ fontSize: 32, marginTop: 12 }}>
                  97%
                </span>
                <span className="font-ayandeh text-white" style={{ fontSize: 16, marginTop: 8 }}>
                  رضایت دانشجو ها
                </span>
              </SurfaceCard>
              <SurfaceCard className="flex-1 relative overflow-hidden" style={{ borderRadius: 24, minHeight: 290 }}>
                <Image
                  src="/images/academy-small.png"
                  alt="نمایی از آکادمی طلوع"
                  fill
                  sizes="(max-width: 768px) 100vw, 215px"
                  className="object-cover"
                  priority={false}
                />
              </SurfaceCard>
            </div>
          </div>

          {/* Text content */}
          <div
            dir="rtl"
            className="w-full min-[768px]:w-[48%] min-[1280px]:flex-1 flex flex-col order-1 min-[768px]:order-1"
            style={{
              marginLeft: "clamp(0px, 2.6vw, 55px)",
            }}
          >
          {/* Section label */}
          <SectionLabel className="block text-center min-[768px]:text-right" style={{ letterSpacing: "0.2px" }}>
            آکادمی طلوع
          </SectionLabel>

          {/* Heading */}
          <SectionTitle
            className="text-center min-[768px]:text-right"
            style={{
              marginTop: 16,
              fontSize: "clamp(24px, 3.5vw, 34px)",
              lineHeight: "clamp(38px, 5vw, 50px)",
            }}
          >
            مسیر یادگیری برنامه‌نویسی را  سریع‌تر و هدفمندتر شروع کنید
          </SectionTitle>

          {/* Main image (mobile only) */}
          <div className="min-[768px]:hidden w-full" style={{ marginTop: 14 }}>
            <Image
              src="/images/academy-big.png"
              alt="فضای آموزشی آکادمی طلوع"
              width={700}
              height={920}
              className="w-full h-auto object-contain rounded-3xl"
              priority={false}
            />
          </div>

          {/* Description */}
          <SectionBody
            className="text-center min-[768px]:text-right"
            style={{
              marginTop: 16,
              fontSize: "clamp(14px, 1.9vw, 18px)",
              lineHeight: "clamp(28px, 3.2vw, 32px)",
            }}
          >
            آکادمی طلوع آموزش‌های حضوری و آنلاین برنامه‌نویسی را با رویکرد تمرین‌محور ارائه می‌دهد. از دوره‌های پایه تا مسیرهای پیشرفته، همراه با پشتیبانی و برنامه‌ی مشخص، کمک می‌کنیم یادگیری شما به مهارت قابل استفاده و قابل ارائه تبدیل شود.
          </SectionBody>

          {/* Feature list */}
          <div className="flex flex-col" style={{ marginTop: 26, gap: 12 }}>
            {features.map((f) => (
              <div key={f.text} className="flex items-start justify-center min-[768px]:justify-start" style={{ gap: 10, minHeight: 34 }}>
                <div className="flex items-center justify-center flex-shrink-0" style={{ width: 24, height: 24, marginTop: 2 }}>
                  {f.icon}
                </div>
                <span
                  className="font-kalameh text-right"
                  style={{ color: "#D6E3FF", lineHeight: "34px", fontSize: "clamp(16px, 2vw, 20px)" }}
                >
                  {f.text}
                </span>
              </div>
            ))}
          </div>

            {/* CTA — "مشاهده دوره‌ها" button */}
            <PrimaryButton
              className="font-kalameh self-center min-[768px]:self-start"
              style={{
                height: "clamp(52px, 6vw, 60px)",
                padding: "0 clamp(18px, 2.5vw, 24px)",
                gap: 10,
                marginTop: "clamp(26px, 4.8vw, 40px)",
                fontSize: "clamp(14px, 2vw, 16px)",
              }}
            >
              <div className="ui-btn-icon" style={{ transform: "rotate(180deg)" }}>
                <HugeiconsIcon icon={ArrowRight01Icon} size={24} color="white" strokeWidth={1.8} />
              </div>
              <span className="ui-btn-label">مشاهده دوره‌ها</span>
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
