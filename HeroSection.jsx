import { motion } from "framer-motion";
import { siteInfo } from "../data/siteData";
import HeroCarousel from "./HeroCarousel";

const APPLE_EASE = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  return (
    <section id="home" className="hero" aria-label="Beranda TI26">
      <div className="container">
        <div className="hero__header">
          <motion.span
            className="hero__kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: APPLE_EASE }}
          >
            {siteInfo.institution}
          </motion.span>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.08, ease: APPLE_EASE }}
          >
            <span className="hero__title-main">{siteInfo.brand}</span>
            <span className="hero__title-sub">Teknologi Informasi</span>
            <span className="hero__title-year">Angkatan 2026</span>
          </motion.h1>

          <motion.p
            className="hero__tagline"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: APPLE_EASE }}
          >
            “{siteInfo.tagline}”
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.3, ease: APPLE_EASE }}
        >
          <HeroCarousel />
        </motion.div>
      </div>
    </section>
  );
}
