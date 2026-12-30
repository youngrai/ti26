import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { siteInfo, slogans } from "../data/siteData";

const APPLE_EASE = [0.22, 1, 0.36, 1];

export default function AboutSection() {
  const stageRef = useRef(null);
  const isInView = useInView(stageRef, { once: false, amount: 0.25 });
  const [sloganIndex, setSloganIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const current = slogans[sloganIndex];
    const timer = window.setTimeout(() => {
      setSloganIndex((prev) => (prev + 1) % slogans.length);
    }, current.duration);
    return () => window.clearTimeout(timer);
  }, [isInView, sloganIndex]);

  const activeSlogan = slogans[sloganIndex];

  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          className="about__editorial"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: APPLE_EASE }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Tentang Angkatan</span>
            <h2 id="about-heading" className="section-title">
              About TI26
            </h2>
          </div>

          <p className="about__lead">“{siteInfo.aboutText}”</p>
        </motion.div>

        <div
          ref={stageRef}
          className="slogan-stage"
          aria-label="Slogan TI26"
        >
          <div className="slogan-stage__viewport" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={sloganIndex}
                className={`slogan-stage__text ${
                  activeSlogan.accent ? "slogan-stage__text--accent" : ""
                }`}
                initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.68, ease: APPLE_EASE }}
              >
                {activeSlogan.text}
              </motion.p>
            </AnimatePresence>
          </div>

          <div
            className="slogan-stage__steps"
            role="tablist"
            aria-label="Urutan slogan TI26"
          >
            {slogans.map((item, idx) => (
              <button
                key={item.text}
                type="button"
                role="tab"
                aria-selected={idx === sloganIndex}
                aria-label={`Slogan ${idx + 1}: ${item.text}`}
                className={`slogan-step ${
                  idx === sloganIndex
                    ? "slogan-step--active"
                    : idx < sloganIndex
                    ? "slogan-step--done"
                    : ""
                }`}
                onClick={() => setSloganIndex(idx)}
              />
            ))}
          </div>

          <span className="slogan-stage__index">
            {String(sloganIndex + 1).padStart(2, "0")} /{" "}
            {String(slogans.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
