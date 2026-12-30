import { motion } from "framer-motion";
import { contactLinks, siteInfo } from "../data/siteData";

const APPLE_EASE = [0.22, 1, 0.36, 1];

function InstagramIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" ry="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.56 7.46L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.85 9.15c.2-.45.45-.47.72-.47h.55c.18 0 .42.06.56.37.18.42.6 1.48.66 1.59.06.11.09.25.01.4-.08.15-.13.24-.26.38-.13.14-.27.3-.39.41-.13.12-.27.25-.12.5.15.25.67 1.1 1.44 1.78.99.88 1.82 1.15 2.08 1.28.26.13.41.11.56-.07.15-.17.64-.74.81-1 .17-.25.34-.21.57-.12.23.09 1.48.7 1.73.83.25.13.42.19.48.3.06.11.06.64-.16 1.25-.22.61-1.28 1.16-1.76 1.22-.48.06-.92.28-3.09-.57-2.6-1.02-4.27-3.68-4.4-3.85-.13-.17-1.05-1.4-1.05-2.67 0-1.27.66-1.89.9-2.15Z" />
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-heading"
    >
      <div className="container container--narrow">
        <motion.div
          className="contact__inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: APPLE_EASE }}
        >
          <div className="section-header section-header--center" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Connect</span>
            <h2 id="contact-heading" className="contact__title">
              {siteInfo.contactTitle}
            </h2>
          </div>

          <div className="contact__actions">
            {contactLinks.map((item) => (
              <motion.a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.ariaLabel}
                title={item.label}
                className={`social-btn social-btn--${item.id}`}
                whileTap={{ scale: 0.94 }}
              >
                {item.id === "instagram" ? <InstagramIcon /> : <WhatsAppIcon />}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
