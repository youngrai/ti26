import { motion } from "framer-motion";
import { strukturMembers } from "../data/siteData";

const APPLE_EASE = [0.22, 1, 0.36, 1];

export default function StrukturSection() {
  return (
    <section
      id="struktur"
      className="section"
      aria-labelledby="struktur-heading"
    >
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: APPLE_EASE }}
        >
          <span className="eyebrow">Kepengurusan</span>
          <h2 id="struktur-heading" className="section-title">
            Struktur TI26
          </h2>
          <p className="section-subtitle">
            Barisan pengurus resmi Teknologi Informasi Angkatan 2026 UIN
            Ar-Raniry Banda Aceh.
          </p>
        </motion.div>

        <div className="struktur__grid">
          {strukturMembers.map((member, index) => (
            <motion.article
              key={member.id}
              className="member-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.65,
                delay: Math.min(index * 0.06, 0.36),
                ease: APPLE_EASE,
              }}
            >
              <div className="member-card__media">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    className="member-card__photo"
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="member-card__placeholder"
                    role="img"
                    aria-label={`Slot foto profil ${member.name}`}
                  >
                    <span className="member-card__number">
                      {String(member.id).padStart(2, "0")}
                    </span>
                    <span className="member-card__initials">
                      {member.initials}
                    </span>
                    <span
                      className="member-card__accent-line"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>

              <div className="member-card__body">
                <span className="member-card__role">{member.role}</span>
                <h3 className="member-card__name">{member.name}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
