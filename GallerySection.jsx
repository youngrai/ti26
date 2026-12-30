import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { galleryPhotos } from "../data/siteData";

const APPLE_EASE = [0.22, 1, 0.36, 1];

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryPhotos.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    selectedIndex !== null ? galleryPhotos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="section gallery"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: APPLE_EASE }}
        >
          <span className="eyebrow">Dokumentasi</span>
          <h2 id="gallery-heading" className="section-title">
            Gallery
          </h2>
          <p className="section-subtitle">
            Arsip momen asli perjalanan, kebersamaan, dan solidaritas TI26.
          </p>
        </motion.div>

        <div className="gallery__grid">
          {galleryPhotos.map((photo, idx) => {
            const layoutClass =
              photo.id === "g-2"
                ? "gallery__item--wide"
                : photo.id === "g-10"
                ? "gallery__item--tall"
                : photo.id === "g-4"
                ? "gallery__item--feature"
                : "";
            return (
              <motion.button
                key={photo.id}
                type="button"
                className={`gallery__item ${layoutClass}`}
                aria-label={`Lihat foto lebih besar: ${photo.caption}`}
                onClick={() => setSelectedIndex(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: Math.min((idx % 3) * 0.08, 0.24),
                  ease: APPLE_EASE,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="gallery__image"
                  loading="lazy"
                />
                <span className="gallery__overlay" aria-hidden="true">
                  <span className="gallery__overlay-label">{photo.caption}</span>
                  <span className="gallery__overlay-icon">
                    <Maximize2 size={14} strokeWidth={2} />
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau foto: ${activePhoto.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="lightbox__close"
              aria-label="Tutup pratinjau foto"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
            >
              <X size={20} strokeWidth={2} />
            </button>

            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              aria-label="Foto sebelumnya"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
            >
              <ChevronLeft size={22} strokeWidth={2} />
            </button>

            <div
              className="lightbox__stage"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="lightbox__image"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: APPLE_EASE }}
                />
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              aria-label="Foto berikutnya"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
            >
              <ChevronRight size={22} strokeWidth={2} />
            </button>

            <div
              className="lightbox__meta"
              onClick={(e) => e.stopPropagation()}
            >
              <span>{activePhoto.caption}</span>
              <span className="lightbox__counter">
                {selectedIndex + 1} / {galleryPhotos.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
