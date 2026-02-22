export default function Hero() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Background gradient — tall hero area with angled bottom */}
      <div
        className="absolute inset-x-0 top-0 -z-10"
        style={{
          height: 648,
          background: "linear-gradient(180deg, #0F172A 0%, #05070D 100%)",
          clipPath: "polygon(0 0, 100% 0, 100% 82%, 0 100%)",
        }}
      />

      <div className="max-w-[1440px] mx-auto px-[55px]">
        {/* Main content row */}
        <div className="flex" style={{ paddingTop: 40, gap: 40 }}>
          {/* Left visual area — contains radial bg, academy pill, MoallemYar card */}
          <div className="relative order-2" style={{ width: 537, minHeight: 500, flexShrink: 0 }}>
            {/* Radial gradient circle background */}
            <div
              className="absolute"
              style={{
                width: 523,
                height: 523,
                right: 7,
                top: 0,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(30,109,235,0.35) 0%, rgba(30,58,138,0.2) 50%, transparent 80%)",
              }}
            />

            {/* Academy pill — white rounded card, top area */}
            <div
              className="absolute bg-surface flex items-center shadow-md border border-line"
              style={{
                width: 237,
                height: 72,
                left: 0,
                top: 40,
                borderRadius: 99,
                padding: "12px 20px",
                gap: 12,
                boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
              }}
            >
              {/* Graduate icon circle */}
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "rgba(59,130,246,0.2)",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M2 8L12 3L22 8L12 13L2 8Z" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 11V17L12 20L18 17V11" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M19 9.5V16.5" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-kalameh text-base text-dark">آکادمی طلوع</span>
            </div>

            {/* MoallemYar card — bottom right area */}
            <div
              className="absolute bg-surface flex flex-col items-center justify-center border border-line"
              style={{
                width: 199,
                height: 154,
                right: 0,
                bottom: 20,
                borderRadius: 12,
                boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
                padding: 16,
              }}
            >
              {/* Bot icon */}
              <svg width="35" height="35" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="7" width="18" height="13" rx="3" stroke="#1E3A8A" strokeWidth="1.5"/>
                <circle cx="9" cy="13" r="1.5" fill="#1E3A8A"/>
                <circle cx="15" cy="13" r="1.5" fill="#1E3A8A"/>
                <path d="M12 3V7" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="12" cy="3" r="1" fill="#1E3A8A"/>
              </svg>
              <h4 className="font-kalameh text-[18px] font-bold text-center text-dark mt-2">
                معلم یار
              </h4>
              <p
                className="font-kalameh text-[13px] text-center mt-1"
                style={{ color: "#B6C2DA", lineHeight: "18px" }}
              >
                دستیار هوش مصنوعی و تولید محتوی برای معلم ها
              </p>
            </div>
          </div>

          {/* Right text content */}
          <div className="flex-1 flex flex-col order-1" style={{ paddingTop: 20 }}>
            {/* Title — Ayandeh-Bold 40px white */}
            <h1
              className="font-ayandeh font-bold text-white text-right"
              style={{ fontSize: 40, lineHeight: "56px" }}
            >
              طلوع؛ اکوسیستم آموزش، محصول
              <br />
              و راهکار برای چالش‌های شما
            </h1>

            {/* Subtitle — Kalameh-Regular 24px white */}
            <p
              className="font-kalameh text-white text-right mt-6"
              style={{ fontSize: 24, lineHeight: "40px" }}
            >
              آموزش‌های حضوری و آنلاین برنامه‌نویسی، محصولات هوش مصنوعی مثل
              &laquo;معلم‌یار&raquo;، و اجرای سامانه‌های سفارشی برای شما
            </p>

            {/* Buttons row — RTL flex naturally starts from right */}
            <div className="flex items-center mt-8" style={{ gap: 16 }}>
              {/* Primary CTA — white bg */}
              <button
                className="flex items-center bg-white hover:shadow-md transition font-kalameh text-base text-black"
                style={{
                  height: 54,
                  borderRadius: 16,
                  padding: "0 20px",
                  gap: 8,
                }}
              >
                <span>مشاهده دوره‌ها</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ transform: "rotate(180deg)" }}>
                  <path d="M8 5V19L19 12L8 5Z" stroke="#1E3A8A" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </button>
              {/* Secondary — white 30% bg */}
              <button
                className="font-kalameh text-base text-white"
                style={{
                  height: 54,
                  borderRadius: 16,
                  padding: "0 20px",
                  background: "rgba(255,255,255,0.3)",
                }}
              >
                محصولات
              </button>
            </div>

            {/* Stats row */}
            <div className="flex mt-12" style={{ gap: 60 }}>
              {[
                { value: "+100", label: "دانشجوی آکادمی" },
                { value: "+12", label: "پروژه/همکاری سازمانی" },
                { value: "97%", label: "رضایت کاربران" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <span
                    className="font-satoshi font-bold block text-primary-light"
                    style={{ fontSize: 48 }}
                  >
                    {s.value}
                  </span>
                  <span
                    className="font-ayandeh block text-text-muted mt-1"
                    style={{ fontSize: 16 }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
