import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "../data/siteData";

const AUTOPLAY_MS = 4000;
const TRANSITION_SEC = 0.8;
const SWIPE_THRESHOLD = 55;
const APPLE_EASE = [0.22, 1, 0.36, 1];

const slideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? "100%" : "-100%",
    opacity: 0.85,
  }),
  center: {
    x: "0%",
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction >= 0 ? "-18%" : "18%",
    opacity: 0.4,
  }),
};

export default function HeroCarousel() {
  const [[currentIndex, direction], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false);

  const paginate = useCallback((step) => {
    setSlide(([prev]) => {
      const next = (prev + step + heroSlides.length) % heroSlides.length;
      return [next, step];
    });
  }, []);

  const goTo = useCallback((targetIdx) => {
    setSlide(([prev]) => {
      if (targetIdx === prev) return [prev, 0];
      return [targetIdx, targetIdx > prev ? 1 : -1];
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      paginate(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, currentIndex, paginate]);

  const activeSlide = heroSlides[currentIndex];

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") paginate(-1);
    if (e.key === "ArrowRight") paginate(1);
  };

  return (
    <div
      className="carousel-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={handleKeyDown}
    >
      <div
        className="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeri foto utama TI26"
      >
        <div className="carousel__track">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={activeSlide.id}
              className="carousel__slide"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: TRANSITION_SEC,
                ease: APPLE_EASE,
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragStart={() => setPaused(true)}
              onDragEnd={(_, info) => {
                setPaused(false);
                if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -450) {
                  paginate(1);
                } else if (
                  info.offset.x > SWIPE_THRESHOLD ||
                  info.velocity.x > 450
                ) {
                  paginate(-1);
                }
              }}
            >
              <img
                src={activeSlide.src}
                alt={activeSlide.alt}
                className="carousel__image"
                loading={currentIndex === 0 ? "eager" : "lazy"}
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="carousel__scrim" aria-hidden="true" />

        <button
          type="button"
          className="carousel__nav-btn carousel__nav-btn--prev"
          aria-label="Foto sebelumnya"
          onClick={() => paginate(-1)}
        >
          <ChevronLeft size={20} strokeWidth={2} />
        </button>

        <button
          type="button"
          className="carousel__nav-btn carousel__nav-btn--next"
          aria-label="Foto berikutnya"
          onClick={() => paginate(1)}
        >
          <ChevronRight size={20} strokeWidth={2} />
        </button>

        <div className="carousel__caption-bar" aria-live="polite">
          <span className="carousel__caption-label">{activeSlide.caption}</span>
          <span className="carousel__counter">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div
        className="carousel__controls"
        role="tablist"
        aria-label="Indikator slide hero"
      >
        {heroSlides.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Tampilkan slide ${idx + 1}: ${slide.caption}`}
              className={`carousel__dot ${
                isActive ? "carousel__dot--active" : ""
              }`}
              onClick={() => goTo(idx)}
            >
              {isActive && (
                <motion.span
                  key={`${slide.id}-${paused ? "p" : "r"}`}
                  className="carousel__dot-progress"
                  initial={{ scaleX: paused ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: paused ? 0.25 : AUTOPLAY_MS / 1000,
                    ease: "linear",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
