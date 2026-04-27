import { PrimaryButton, SectionBody, SectionLabel, SectionTitle } from "./ui/UiPrimitives";

export default function ProductPromo() {
  return (
    <section
      className="w-full productpromo-section"
      style={{
        minHeight: "clamp(560px, 115vw, 1609px)",
        backgroundImage: "url('/images/MoalemYarSection.png')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="mx-auto flex h-full w-full max-w-[1440px] justify-center"
        style={{
          paddingRight: "clamp(16px, 3.8vw, 55px)",
          paddingLeft: "clamp(16px, 3.8vw, 55px)",
        }}
      >
        <div
          className="productpromo-content flex flex-col items-center text-center"
          style={{
            paddingTop: "clamp(48px, 8vw, 80px)",
            paddingBottom: "clamp(44px, 8vw, 72px)",
            maxWidth: 763,
          }}
        >
          <SectionLabel style={{ color: "#2A86FF" }}>
            محصولات هوشمند
          </SectionLabel>

          <SectionTitle
            className="text-white productpromo-title"
            style={{ marginTop: 16, fontSize: "clamp(26px, 5.5vw, 34px)", lineHeight: "clamp(40px, 7vw, 50px)" }}
          >
            <span className="productpromo-title-main">معلم‌یار؛ دستیار هوش مصنوعی برای معلم‌ها</span>
            <span className="productpromo-title-secondary block">از طرح درس تا آزمون، در چند دقیقه</span>
          </SectionTitle>

          <SectionBody
            className="productpromo-desc"
            style={{
              marginTop: 16,
              fontSize: "clamp(15px, 3.3vw, 18px)",
              lineHeight: "clamp(29px, 5.5vw, 32px)",
              maxWidth: 763,
            }}
          >
            معلم‌یار برای معلم‌ها و مدرس‌ها ساخته شده تا کارهای زمان‌بر آموزشی را سریع‌تر و دقیق‌تر انجام دهند. از
            طراحی طرح درس و فعالیت کلاسی تا تولید سوال و تکلیف، خلاصه‌سازی منابع و آماده‌سازی محتوای آموزشی
            همه در یک ابزار ساده و قابل سفارش برای عموم.
          </SectionBody>

          <PrimaryButton
            className="productpromo-cta font-kalameh font-bold text-white"
            style={{
              marginTop: "clamp(34px, 6vw, 60px)",
              width: "clamp(170px, 42vw, 203px)",
              height: "clamp(54px, 7.5vw, 60px)",
              fontSize: "clamp(14px, 3vw, 16px)",
            }}
          >
            سفارش معلم‌یار
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
