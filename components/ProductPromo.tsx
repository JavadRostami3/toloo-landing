export default function ProductPromo() {
  return (
    <section className="w-full bg-section" style={{ height: 1024 }}>
      <div className="max-w-[1440px] mx-auto px-[55px]" style={{ paddingTop: 40 }}>
        {/* Center-aligned text block (width ~763px) */}
        <div className="flex flex-col items-center" style={{ maxWidth: 763, margin: "0 auto" }}>
          {/* Section label */}
          <span
            className="font-ayandeh"
            style={{ fontSize: 16, lineHeight: "24px", color: "#1E6DEB" }}
          >
            محصولات هوشمند
          </span>

          {/* Heading */}
          <h2
            className="font-kalameh font-bold text-center text-dark"
            style={{ fontSize: 34, lineHeight: "50px", marginTop: 16 }}
          >
            معلم‌یار؛ دستیار هوش مصنوعی برای معلم‌ها
            <br />
            از طرح درس تا آزمون، در چند دقیقه
          </h2>

          {/* Description */}
          <p
            className="font-opensans text-center text-text-body"
            style={{ fontSize: 18, lineHeight: "32px", marginTop: 16 }}
          >
            معلم‌یار برای معلم‌ها و مدرس‌ها ساخته شده تا کارهای زمان‌بر آموزشی را سریع‌تر و
            دقیق‌تر انجام دهند. از طراحی طرح درس و فعالیت کلاسی تا تولید سوال و تکلیف، خلاصه‌سازی
            منابع و آماده‌سازی محتوای آموزشی همه در یک ابزار ساده و قابل سفارش برای عموم.
          </p>

          {/* CTA Button */}
          <button
            className="flex items-center justify-center bg-primary text-white font-kalameh"
            style={{
              width: 203,
              height: 54,
              borderRadius: 16,
              fontSize: 16,
              marginTop: 60,
            }}
          >
            سفارش معلم‌یار
          </button>
        </div>

        {/* Ellipse visual area — 1330x565 */}
        <div
          className="relative mx-auto"
          style={{ width: 1330, height: 565, marginTop: 52 }}
        >
          {/* Outer ellipse — radial gradient */}
          <div
            className="absolute inset-0"
            style={{
              borderRadius: "50%",
              background:
                "radial-gradient(ellipse at center, rgba(30,58,138,0.35) 41%, rgba(15,23,42,0.75) 71%, rgba(5,7,13,0.95) 100%)",
            }}
          />

          {/* Middle ellipse ring — border only */}
          <div
            className="absolute"
              style={{
              width: 1243,
              height: 522,
              right: 44,
              top: 43,
              borderRadius: "50%",
              border: "1px solid rgba(96,165,250,0.45)",
            }}
          />

          {/* Inner ellipse ring — border only */}
          <div
            className="absolute"
            style={{
              width: 983,
              height: 392,
              right: 174,
              top: 173,
              borderRadius: "50%",
              border: "1px solid rgba(96,165,250,0.45)",
            }}
          />

          {/* Product image placeholder */}
          <div
            className="absolute bg-surface/70 border border-line"
            style={{
              width: 722,
              height: 544,
              right: 304,
              top: 21,
              borderRadius: 12,
            }}
          />

          {/* Top row pills — orange + purple */}
            <div
            className="absolute flex justify-center"
            style={{ left: 0, right: 0, top: 226, gap: 0 }}
          >
            {/* Orange pill — "ساخت سوال، آزمون و تکلیف" at x=202 */}
            <div
              className="absolute font-kalameh font-bold text-white text-center"
              style={{
                width: 289,
                height: 79,
                right: 202,
                borderRadius: 99,
                background: "#F08019",
                boxShadow: "0 6px 40px 4px rgba(0,0,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
              }}
            >
              ساخت سوال، آزمون و تکلیف
            </div>

            {/* Purple pill — "طرح درس و سناریوی تدریس" at x=840 */}
            <div
              className="absolute font-kalameh font-bold text-white text-center"
              style={{
                width: 289,
                height: 79,
                right: 840,
                borderRadius: 99,
                background: "#C452FF",
                boxShadow: "0 6px 40px 4px rgba(0,0,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
              }}
            >
              طرح درس و سناریوی تدریس
            </div>
          </div>

          {/* Bottom row pills — green + blue */}
            <div
            className="absolute flex justify-center"
            style={{ left: 0, right: 0, top: 442, gap: 0 }}
          >
            {/* Green pill — "حضور غیاب و آنالیز پیشرفت" at x=75 */}
            <div
              className="absolute font-kalameh font-bold text-white text-center"
              style={{
                width: 289,
                height: 79,
                right: 75,
                borderRadius: 99,
                background: "#00BD48",
                boxShadow: "0 6px 40px 4px rgba(0,0,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
              }}
            >
              حضور غیاب و آنالیز پیشرفت
            </div>

            {/* Blue pill — "تولید محتوای آموزشی و خلاصه‌" at x=962 */}
            <div
              className="absolute font-kalameh font-bold text-white text-center"
              style={{
                width: 289,
                height: 79,
                right: 962,
                borderRadius: 99,
                background: "#528FFF",
                boxShadow: "0 6px 40px 4px rgba(0,0,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
              }}
            >
              تولید محتوای آموزشی و خلاصه‌
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
