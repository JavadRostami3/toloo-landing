import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

interface SlideData {
  title: string;
  subtitle: string;
  image: string;
}

const slides: SlideData[] = [
  {
    title: "معلم یار",
    subtitle: "دستیار هوش مصنوعی معلم ها",
    image: "/images/Moalemyar.png",
  },
  {
    title: "آموزش یار",
    subtitle: "راهنمای دستیار آموزشی با هوش مصنوعی",
    image: "/images/AmoozeshYar.png",
  },
  {
    title: "آکادمی طلوع",
    subtitle: "آموزش‌های حضوری و آنلاین برنامه‌نویسی",
    image: "/images/toloo slider.png",
  },
];

type CardPosition = "front" | "back-left" | "back-right";

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  /* Auto-rotation — resets each time the user clicks a card */
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const getPosition = useCallback(
    (index: number): CardPosition => {
      const diff = (index - activeIndex + slides.length) % slides.length;
      if (diff === 0) return "front";
      if (diff === 1) return "back-right";
      return "back-left";
    },
    [activeIndex]
  );

  const handleCardClick = (index: number) => {
    if (getPosition(index) !== "front") {
      setActiveIndex(index);
    }
  };

  return (
    <div className="hero-slider">
      {/* Card container — aspect-ratio matches Zeplin 750×520 */}
      <div className="hero-slider__track">
        {slides.map((slide, index) => {
          const pos = getPosition(index);
          const isFront = pos === "front";

          return (
            <div
              key={index}
              className={`hero-slider__card hero-slider__card--${pos}`}
              onClick={() => handleCardClick(index)}
            >
              {/* Inner content (padded) */}
              <div className="hero-slider__card-inner">
                {/* Title / subtitle — visible only on front card */}
                <div
                  className="hero-slider__card-text"
                  style={{
                    opacity: isFront ? 1 : 0,
                    maxHeight: isFront ? 120 : 0,
                  }}
                >
                  <h3 className="hero-slider__card-title">{slide.title}</h3>
                  <p className="hero-slider__card-subtitle">{slide.subtitle}</p>
                </div>

                {/* Product screenshot */}
                <div className="hero-slider__card-image-wrap">
                  <Image
                    className="hero-slider__card-image"
                    src={slide.image}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 767px) 67vw, (max-width: 1200px) 42vw, 500px"
                    priority={index === 0}
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dots */}
      <div className="hero-slider__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-slider__dot ${i === activeIndex ? "hero-slider__dot--active" : ""}`}
            onClick={() => setActiveIndex(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
