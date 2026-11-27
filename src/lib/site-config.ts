export const siteConfig = {
  name: "Bauen",
  tagline: "Građevinska firma",
  description:
    "Bauen obavlja građevinske radove, rekonstrukcije i upravljanje projektima uz fokus na kvalitet, rokove i transparentnost.",
  email: "info@bauen.rs",
  jobsEmail: "posao@bauen.rs",
  phone: "+381 66 604 00 22",
  address: {
    street: "Milivoja Čobanskog 200",
    city: "Vrbas",
    postal: "21460",
    country: "Srbija",
  },
  workingHours: [
    { days: "Ponedeljak – Petak", hours: "08:00 – 16:00" },
    { days: "Subota – Nedelja", hours: "Zatvoreno" },
  ],
  /** Ostavi prazan string dok nema pravog profila — ikone se ne prikazuju. */
  social: {
    twitter: "",
    facebook: "",
    discord: "",
    linkedin: "",
    instagram: "",
    youtube: "",
  },
} as const;

/** Figma 117:371 — prva grupa linkova u hero pill-u */
export const navPrimary = [
  { href: "/", label: "NASLOVNA" },
  { href: "/o-nama", label: "O NAMA" },
] as const;

/** Druga grupa */
export const navSecondary = [
  { href: "/projekti", label: "PROJEKTI" },
  { href: "/kontakt", label: "KONTAKT" },
] as const;

export const navItemsAll = [...navPrimary, ...navSecondary] as const;
