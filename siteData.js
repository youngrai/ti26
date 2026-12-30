/**
 * TI26 Official Website — Centralized Content & Assets Configuration
 * Edit file ini untuk memperbarui foto, data pengurus, slogan, dan kontak.
 */

export const siteInfo = {
  brand: "TI26",
  fullName: "Teknologi Informasi Angkatan 2026",
  institution: "UIN Ar-Raniry Banda Aceh",
  tagline: "Satu angkatan, satu perjalanan, banyak cerita.",
  aboutText:
    "TI26 adalah bagian dari perjalanan mahasiswa Teknologi Informasi angkatan 2026 UIN Ar-Raniry Banda Aceh. Bersama membangun pengalaman, kreativitas, dan solidaritas dalam satu perjalanan.",
  contactTitle: "Stay Connected With TI26",
  copyright: "© 2026 TI26. All Rights Reserved.",
  logo: "/assets/logo-ti26.png",
};

export const navLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "struktur", label: "Struktur Angkatan", href: "#struktur" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/**
 * 5 foto utama Hero Carousel — sudah di-crop presisi ke rasio 16:9 (1024x576).
 */
export const heroSlides = [
  {
    id: "slide-1",
    src: "/assets/hero/slide-1.jpg",
    alt: "Foto bersama seluruh angkatan TI26 di depan spanduk HIMA-TI COPYPASTE",
    caption: "Kebersamaan Angkatan 2026",
  },
  {
    id: "slide-2",
    src: "/assets/hero/slide-2.jpg",
    alt: "Formasi TI26 dari atas lapangan dengan bendera HIMA-TI",
    caption: "Formasi Satu Barisan",
  },
  {
    id: "slide-3",
    src: "/assets/hero/slide-3.jpg",
    alt: "Momen kebersamaan TI26 bersama panitia di lapangan kegiatan",
    caption: "Langkah Awal di Kampus",
  },
  {
    id: "slide-4",
    src: "/assets/hero/slide-4.jpg",
    alt: "Antusiasme mahasiswa TI26 membentuk salam TI di depan banner kode",
    caption: "Identitas Teknologi Informasi",
  },
  {
    id: "slide-5",
    src: "/assets/hero/slide-5.jpg",
    alt: "Solidaritas malam keakraban TI26 berangkulan di bawah cahaya api unggun",
    caption: "Solidaritas Tanpa Batas",
  },
];

/**
 * Slogan animasi typography berurutan di section About.
 */
export const slogans = [
  { text: "SOLIDARITAS TANPA BATAS!", accent: false, duration: 2500 },
  { text: "BEBAS!", accent: true, duration: 1900 },
  { text: "KREATIVITAS TANPA BATAS!", accent: false, duration: 2500 },
  { text: "JELAS!", accent: true, duration: 1900 },
  { text: "TEKNOLOGI INFORMASI!", accent: false, duration: 2300 },
  { text: "SEMAKIN DI ATAS!", accent: true, duration: 2800 },
];

/**
 * Data Struktur TI26 — ejaan sesuai data resmi.
 * Untuk menambahkan foto profil, isi field `photo` dengan path gambar (contoh: "/assets/pengurus/ozie.jpg").
 */
export const strukturMembers = [
  {
    id: 1,
    role: "Komandan Tingkat",
    name: "MUHAMMAD OZIE FAHKREZY",
    initials: "OF",
    photo: null,
  },
  {
    id: 2,
    role: "Wakil Komandan Tingkat",
    name: "ZUHRA SABDARI",
    initials: "ZS",
    photo: null,
  },
  {
    id: 3,
    role: "Koordinator Lapangan",
    name: "M AQIL MUMARIS",
    initials: "AM",
    photo: null,
  },
  {
    id: 4,
    role: "PDD / Media",
    name: "RAISAL ISTIQBAR",
    initials: "RI",
    photo: null,
  },
  {
    id: 5,
    role: "PDD",
    name: "BATANG GELINGANG RAYA SY",
    initials: "BG",
    photo: null,
  },
  {
    id: 6,
    role: "Bendahara",
    name: "MUHAMMAD ARIFIN ILHAM SIREGAR",
    initials: "AI",
    photo: null,
  },
  {
    id: 7,
    role: "Sekretaris",
    name: "MUHAMMAD RAHIL ANNAHAL",
    initials: "RA",
    photo: null,
  },
];

/**
 * Seluruh foto dokumentasi asli TI26 dalam rasio aslinya untuk masonry gallery.
 */
export const galleryPhotos = [
  {
    id: "g-2",
    src: "/assets/gallery/photo-2.jpg",
    alt: "Foto bersama angkatan TI26 di depan spanduk HIMA-TI COPYPASTE",
    caption: "Keluarga Besar TI26",
  },
  {
    id: "g-10",
    src: "/assets/gallery/photo-10.jpg",
    alt: "Api unggun malam puncak kegiatan angkatan TI26",
    caption: "Malam Api Unggun",
  },
  {
    id: "g-6",
    src: "/assets/gallery/photo-6.jpg",
    alt: "Salam khas TI bersama seluruh anggota di depan spanduk program Java",
    caption: "Salam TI",
  },
  {
    id: "g-3",
    src: "/assets/gallery/photo-3.jpg",
    alt: "Tampak atas formasi angkatan TI26 bersama bendera",
    caption: "Formasi Lapangan",
  },
  {
    id: "g-8",
    src: "/assets/gallery/photo-8.jpg",
    alt: "Mahasiswa TI26 saling merangkul pada sesi malam keakraban",
    caption: "Solidaritas Malam",
  },
  {
    id: "g-5",
    src: "/assets/gallery/photo-5.jpg",
    alt: "Barisan mahasiswa dan mahasiswi TI26 di depan spanduk COPYPASTE",
    caption: "Potret Kebersamaan",
  },
  {
    id: "g-4",
    src: "/assets/gallery/photo-4.jpg",
    alt: "Foto udara TI26 bersama kakak tingkat dan panitia",
    caption: "Bersama HIMA-TI",
  },
  {
    id: "g-9",
    src: "/assets/gallery/photo-9.jpg",
    alt: "Siluet peserta kegiatan di depan api unggun",
    caption: "Menjaga Api Kebersamaan",
  },
  {
    id: "g-7",
    src: "/assets/gallery/photo-7.jpg",
    alt: "Senyum dan semangat angkatan TI26 di bawah bendera HIMA-TI",
    caption: "Generasi TI 2026",
  },
];

/**
 * Kontak resmi — username dan nomor telepon TIDAK ditampilkan sebagai teks di halaman.
 */
export const contactLinks = [
  {
    id: "instagram",
    label: "Instagram TI26",
    href: "https://www.instagram.com/it_uinarraniry26/",
    ariaLabel: "Buka Instagram resmi TI26",
  },
  {
    id: "whatsapp",
    label: "WhatsApp TI26",
    href: "https://wa.me/6285169586608",
    ariaLabel: "Hubungi TI26 melalui WhatsApp",
  },
];
