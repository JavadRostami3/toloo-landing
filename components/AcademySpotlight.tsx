import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  BookmarkCheckIcon,
  ComputerCheckIcon,
  Message02Icon,
} from "@hugeicons/core-free-icons";

export default function AcademySpotlight() {
  const features = [
    {
      icon: <HugeiconsIcon icon={BookmarkCheckIcon} size={24} color="#1E3A8A" strokeWidth={1.5} />,
      text: "دوره‌های حضوری و آنلاین با مسیر مشخص",
    },
    {
      icon: <HugeiconsIcon icon={ComputerCheckIcon} size={24} color="#1E3A8A" strokeWidth={1.5} />,
      text: "پیگیری پیشرفت و یادگیر با lms طلوع",
    },
    {
      icon: <HugeiconsIcon icon={Message02Icon} size={24} color="#1E3A8A" strokeWidth={1.5} />,
      text: "وبیارهای تخصصی و جلسات تکمیلی",
    },
  ];

  return (
    <section className="w-full bg-section" style={{ height: 613 }}>
      <div className="max-w-[1440px] mx-auto px-[55px] flex" style={{ paddingTop: 40, gap: 0 }}>
        {/* Left — image area with stats card (width ~629px) */}
        <div className="flex flex-shrink-0 order-2" style={{ width: 629, height: 533, gap: 16 }}>
          {/* Column 1: Stats card + small image */}
          <div className="flex flex-col" style={{ width: 215, gap: 18 }}>
            {/* 97% stats card — primary bg */}
            <div
              className="bg-surface-2 border border-line flex flex-col items-center justify-center"
              style={{ width: 215, height: 225, borderRadius: 24 }}
            >
              {/* Book icon */}
              <HugeiconsIcon icon={BookOpen01Icon} size={34} color="#93C5FD" strokeWidth={1.8} />
              <span
                className="font-satoshi font-bold text-white"
                style={{ fontSize: 32, marginTop: 12 }}
              >
                97%
              </span>
              <span
                className="font-ayandeh text-white"
                style={{ fontSize: 16, marginTop: 8 }}
              >
                رضایت دانشجو ها
              </span>
            </div>
            {/* Small image placeholder */}
            <div
              className="bg-surface flex-1 border border-line"
              style={{ borderRadius: 24, minHeight: 290 }}
            />
          </div>

          {/* Column 2: Person image placeholder (398x533) */}
          <div
            className="bg-surface flex-1 border border-line"
            style={{ borderRadius: 24, minHeight: 533 }}
          />
        </div>

        {/* Right — text content (width ~717px) */}
        <div className="flex-1 flex flex-col order-1" style={{ paddingRight: 0, paddingLeft: 0, marginLeft: 55 }}>
          {/* Section label */}
          <span
            className="font-ayandeh text-right block"
            style={{ fontSize: 16, lineHeight: "24px", color: "#1E6DEB" }}
          >
            آکادمی طلوع
          </span>

          {/* Heading */}
          <h2
            className="font-kalameh font-bold text-right text-dark"
            style={{ fontSize: 34, lineHeight: "50px", marginTop: 16 }}
          >
            مسیر یادگیری برنامه‌نویسی را  سریع‌تر و هدفمندتر شروع کنید
          </h2>

          {/* Description */}
          <p
            className="font-opensans text-right text-text-body"
            style={{ fontSize: 18, lineHeight: "32px", marginTop: 16 }}
          >
            آکادمی طلوع آموزش‌های حضوری و آنلاین برنامه‌نویسی را با رویکرد تمرین‌محور ارائه می‌دهد. از دوره‌های پایه تا مسیرهای پیشرفته، همراه با پشتیبانی و برنامه‌ی مشخص، کمک می‌کنیم یادگیری شما به مهارت قابل استفاده و قابل ارائه تبدیل شود.
          </p>

          {/* Feature list */}
          <div className="flex flex-col" style={{ marginTop: 25, gap: 14 }}>
            {features.map((f) => (
              <div key={f.text} className="flex items-center flex-row-reverse" style={{ gap: 12, height: 27 }}>
                <div className="flex items-center justify-center flex-shrink-0" style={{ width: 24, height: 24 }}>
                  {f.icon}
                </div>
                <span
                  className="font-kalameh text-text-body"
                  style={{ fontSize: 16 }}
                >
                  {f.text}
                </span>
              </div>
            ))}
          </div>

          {/* CTA — "مشاهده دوره‌ها" button */}
          <button
            className="self-end flex items-center bg-primary text-white font-kalameh"
            style={{
              height: 54,
              borderRadius: 16,
              padding: "0 20px",
              gap: 10,
              marginTop: 40,
              fontSize: 16,
            }}
          >
            <span>مشاهده دوره‌ها</span>
            <div style={{ transform: "rotate(180deg)", display: "flex", alignItems: "center" }}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={24} color="white" strokeWidth={1.8} />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
