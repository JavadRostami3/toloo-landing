export default function AcademySpotlight() {
  const features = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M4 19V5C4 3.89543 4.89543 3 6 3H18C19.1046 3 20 3.89543 20 5V19L12 15L4 19Z" fill="#1E3A8A"/>
        </svg>
      ),
      text: "دوره‌های حضوری و آنلاین با مسیر مشخص",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4" width="16" height="13" rx="2" stroke="#1E3A8A" strokeWidth="1.5"/>
          <path d="M9 21H15" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M10 10L11.5 11.5L14 9" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      text: "پیگیری پیشرفت و یادگیر با lms طلوع",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C14.7614 22 17.5 21 17.5 21L22 22L21 17.5C21 17.5 22 14.7614 22 12C22 6.47715 17.5228 2 12 2Z" fill="#1E3A8A"/>
        </svg>
      ),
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
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                <path d="M3.4 5.1H17V30.88H5.1C4.16 30.88 3.4 30.12 3.4 29.18V5.1Z" fill="#93C5FD"/>
                <path d="M17 5.1H30.6V29.18C30.6 30.12 29.84 30.88 28.9 30.88H17V5.1Z" fill="#93C5FD"/>
              </svg>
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
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ transform: "rotate(180deg)" }}>
              <path d="M8 5V19L19 12L8 5Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
