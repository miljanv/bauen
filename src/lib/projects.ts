export type ProjectMetaRow = {
  label: string;
  value: string;
};

export type ProjectGalleryItem = {
  src: string;
  alt: string;
  layout: "half" | "full";
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  heroImage: string;
  heroImageAlt: string;
  /** Figma hero crop — fokus na gornji deo kadra */
  heroObjectPosition?: string;
  meta: ProjectMetaRow[];
  metaExpanded?: ProjectMetaRow[];
  summaryShort: string;
  summaryParagraphs: string[];
  gallery: ProjectGalleryItem[];
  /** Prikaži na početnoj (pored stranice /projekti). */
  featured?: boolean;
};

const GALLERY_LAYOUT: ProjectGalleryItem["layout"][] = [
  "half",
  "half",
  "full",
  "half",
  "half",
];

function galleryFromFolder(
  folder: string,
  count: number,
  alt: string,
): ProjectGalleryItem[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `${folder}/gallery-${i + 1}.jpg`,
    alt: `${alt} — fotografija ${i + 1}`,
    layout: GALLERY_LAYOUT[i % GALLERY_LAYOUT.length]!,
  }));
}

export const projects: Project[] = [
  {
    slug: "magistralni-gasovod-balkanski-tok",
    title: "Građevinski radovi na magistralnom toku gasovoda „Balkanski tok“",
    subtitle:
      "Magistralni gasovod „Balkanski tok“, deo „Turskog toka“ — 403 km trase od Zaječara do Horgoša.",
    seoTitle: "Magistralni gasovod Balkanski tok",
    seoDescription:
      "Bauen — građevinski radovi na magistralnom gasovodu Balkanski tok: merne i blok ventil stanice i kompresorska stanica u Žabarima.",
    category: "Energetska infrastruktura / Gasovodi",
    heroImage: "/images/projekti/balkanski-tok/hero.jpg",
    heroImageAlt: "Kompresorska stanica i objekti magistralnog gasovoda Balkanski tok",
    heroObjectPosition: "center 35%",
    featured: true,
    meta: [
      { label: "Projekat", value: "Balkanski tok / Turski tok" },
      { label: "Kategorija", value: "Energetska infrastruktura / Gasovodi" },
      { label: "Lokacija", value: "Srbija — Zaječar do Horgoša" },
    ],
    metaExpanded: [
      { label: "Period realizacije", value: "2019 — 2021" },
      { label: "Investitor", value: "Transgas" },
      { label: "Tip radova", value: "Građevinski radovi na gasovodu" },
      { label: "Dužina trase", value: "403 km" },
      { label: "Kapacitet gasovoda", value: "oko 13 milijardi m³ godišnje" },
      { label: "Prečnik / pritisak", value: "1200 mm / do 75 bara" },
      { label: "Obim projekta", value: "190.000+ tona cevi; 12 prelaza preko vode" },
    ],
    summaryShort:
      "Magistralni gasovod „Balkanski tok“, deo „Turskog toka“, jedan je od najznačajnijih infrastrukturnih projekata u Srbiji. Trasa duga 403 kilometra predstavlja važnu kariku u transportu gasa do krajnjih korisnika.",
    summaryParagraphs: [
      "Magistralni gasovod „Balkanski tok“, koji je deo „Turskog toka“, jedan je od najznačajnijih projekata u Srbiji. Trasa duga 403 kilometra predstavlja važnu kariku u transportu gasa do krajnjih korisnika širom Evrope.",
      "Među izvođačima na projektu našla se i kompanija Bauen, koja je preuzela gotovo sav građevinski posao na ovoj deonici. Radovi su izvođeni u vreme pandemije korona virusa, što je dodatno otežalo organizaciju i tempo na terenu.",
      "Duž trase od Zaječara do Horgoša izgrađeno je više od 20 objekata — 4 glavne merne stanice, 18 blok ventil stanica i jedinstvena kompresorska stanica u Žabarima kod Velike Plane, jedina te namene u Srbiji i na samom „Balkanskom toku“.",
      "Kompresorsku stanicu gradilo je blizu 1.500 radnika, a svakodnevno je bilo angažovano oko 600 ljudi. Unutar stanice gas se filtrira od mehaničkih primesa, sabija i hladi radi daljeg transporta.",
      "Kapacitet gasovoda kroz Srbiju iznosi oko 13 milijardi kubnih metara godišnje, prečnik je 1.200 mm, a maksimalni pritisak 75 bara. Realizacija je trajala dve godine (2019–2021), uz više od 190.000 tona cevi velikog prečnika i 12 prelaza preko velikih vodenih prepreka.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/balkanski-tok",
      11,
      "Balkanski tok",
    ),
  },
  {
    slug: "nadvoznjak-na-auto-putu-milos-veliki",
    title: "Nadvožnjak na auto-putu „Miloš Veliki“",
    subtitle:
      "Izgradnja nadvožnjaka — stubovi, krakovi i betonske konstrukcije na trasi auto-puta „Miloš Veliki“.",
    seoTitle: "Nadvožnjak Miloš Veliki",
    seoDescription:
      "Bauen — izgradnja nadvožnjaka na auto-putu Miloš Veliki: stubovi, armiranobetonske konstrukcije i radovi niskogradnje.",
    category: "Niskogradnja / Saobraćajna infrastruktura",
    heroImage: "/images/projekti/milos-veliki/hero.jpg",
    heroImageAlt: "Stubovi i krakovi nadvožnjaka na auto-putu Miloš Veliki",
    featured: true,
    meta: [
      { label: "Projekat", value: "Nadvožnjak — auto-put „Miloš Veliki“" },
      { label: "Kategorija", value: "Niskogradnja / Saobraćajna infrastruktura" },
      { label: "Lokacija", value: "Srbija" },
    ],
    metaExpanded: [
      { label: "Tip radova", value: "Izgradnja nadvožnjaka i AB konstrukcija" },
    ],
    summaryShort:
      "Na trasi auto-puta „Miloš Veliki“ izveli smo radove na nadvožnjaku — od stubova i krakova do armiranobetonskih elemenata i organizacije na velikom infrastrukturnom gradilištu.",
    summaryParagraphs: [
      "Projekat nadvožnjaka na auto-putu „Miloš Veliki“ spada među naše najzahtevnije radove niskogradnje. Obuhvatao je izgradnju stubova, krakova i armiranobetonskih konstrukcija u uslovima aktivnog saobraćajnog i građevinskog koridora.",
      "Na terenu smo koordinirali mehanizaciju, oplatu, armaturu i betoniranje uz jasnu faznu organizaciju i kontrolu kvaliteta. Ovakvi objekti zahtevaju preciznost, rokove i pouzdanu logistiku — upravo ono što Bauen donosi na velike infrastrukturne projekte.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/milos-veliki",
      19,
      "Nadvožnjak Miloš Veliki",
    ),
  },
  {
    slug: "asfaltna-baza-za-extra-auto",
    title: "Asfaltna baza za Extra Auto",
    subtitle:
      "Izrada asfaltne baze i pratećih građevinskih radova za firmu Extra Auto.",
    seoTitle: "Asfaltna baza Extra Auto",
    seoDescription:
      "Bauen — izrada asfaltne baze za Extra Auto: zemljani, betonski i prateći građevinski radovi.",
    category: "Industrijski objekti / Niskogradnja",
    heroImage: "/images/projekti/extra-auto/hero.jpg",
    heroImageAlt: "Gradilište asfaltne baze Extra Auto",
    featured: true,
    meta: [
      { label: "Projekat", value: "Asfaltna baza Extra Auto" },
      { label: "Kategorija", value: "Industrijski objekti / Niskogradnja" },
      { label: "Lokacija", value: "Srbija" },
    ],
    metaExpanded: [
      { label: "Tip radova", value: "Izrada asfaltne baze i građevinski radovi" },
    ],
    summaryShort:
      "Za firmu Extra Auto izveli smo izradu asfaltne baze uz zemljane, betonske i prateće građevinske radove na industrijskom lokalitetu.",
    summaryParagraphs: [
      "Projekat asfaltne baze za Extra Auto obuhvatio je pripremu terena, betonske i prateće građevinske radove potrebne za funkcionisanje proizvodnog kompleksa.",
      "Radovi su vođeni uz usklađivanje sa dinamikom investitora i zahtevima industrijskog objekta — od oplate i armature do završnih faza na platou i pratećim objektima.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/extra-auto",
      17,
      "Asfaltna baza Extra Auto",
    ),
  },
  {
    slug: "sportski-centar-zmajevo",
    title: "Sportski centar „Zmajevo“",
    subtitle:
      "Izgradnja sportskog objekta u Zmajevu — objekat, teren i prateća infrastruktura.",
    seoTitle: "Sportski centar Zmajevo",
    seoDescription:
      "Bauen — izgradnja sportskog centra Zmajevo: objekat, sportski teren i prateći radovi.",
    category: "Visokogradnja / Sportski objekti",
    heroImage: "/images/projekti/zmajevo/hero.jpg",
    heroImageAlt: "Sportski centar Zmajevo — objekat i teren",
    featured: true,
    meta: [
      { label: "Projekat", value: "Sportski centar „Zmajevo“" },
      { label: "Kategorija", value: "Visokogradnja / Sportski objekti" },
      { label: "Lokacija", value: "Zmajevo, Srbija" },
    ],
    metaExpanded: [
      { label: "Tip radova", value: "Izgradnja sportskog objekta i terena" },
    ],
    summaryShort:
      "U Zmajevu smo izgradili sportski centar — objekat sa pratećim prostorijama, sportskim terenom i infrastrukturom namenjenom lokalnoj zajednici.",
    summaryParagraphs: [
      "Sportski centar „Zmajevo“ predstavlja objekat namenjen sportu i rekreaciji lokalne zajednice. Radovi su obuhvatili izgradnju objekta, uređenje terena i prateću infrastrukturu.",
      "Kombinacija visokogradnje i spoljnih radova zahtevala je usklađenu organizaciju na terenu kako bi objekat i sportski prostor bili spremni za upotrebu u dogovorenom roku.",
    ],
    gallery: galleryFromFolder("/images/projekti/zmajevo", 5, "Sportski centar Zmajevo"),
  },
  {
    slug: "stambeno-poslovni-objekat",
    title: "Stambeno-poslovni objekat",
    subtitle:
      "Izgradnja stambeno-poslovnog objekta — od konstrukcije do završnih radova.",
    seoTitle: "Stambeno-poslovni objekat",
    seoDescription:
      "Bauen — izgradnja stambeno-poslovnog objekta: grubi i zanatski građevinski radovi.",
    category: "Visokogradnja / Stambeno-poslovni objekti",
    heroImage: "/images/projekti/stambeno-poslovni/hero.jpg",
    heroImageAlt: "Stambeno-poslovni objekat u izgradnji",
    meta: [
      { label: "Projekat", value: "Stambeno-poslovni objekat" },
      { label: "Kategorija", value: "Visokogradnja / Stambeno-poslovni objekti" },
      { label: "Lokacija", value: "Srbija" },
    ],
    metaExpanded: [
      { label: "Tip radova", value: "Izgradnja stambeno-poslovnog objekta" },
    ],
    summaryShort:
      "Izgradnja stambeno-poslovnog objekta obuhvatila je konstrukciju, fasadne i unutrašnje radove u skladu sa projektom i zahtevima investitora.",
    summaryParagraphs: [
      "Na ovom projektu realizovali smo izgradnju stambeno-poslovnog objekta — od nosive konstrukcije do završnih i zanatskih radova.",
      "Cilj je bio pouzdan objekat koji spaja stambene i poslovne funkcije, uz kvalitetnu izvedbu i jasnu kontrolu faza na gradilištu.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/stambeno-poslovni",
      8,
      "Stambeno-poslovni objekat",
    ),
  },
  {
    slug: "stambena-zgrada-u-novom-sadu",
    title: "Stambena zgrada u Novom Sadu",
    subtitle:
      "Izgradnja stambene zgrade u Novom Sadu — kompletni građevinski radovi.",
    seoTitle: "Stambena zgrada Novi Sad",
    seoDescription:
      "Bauen — izgradnja stambene zgrade u Novom Sadu: konstrukcija, fasada i završni radovi.",
    category: "Visokogradnja / Stambeni objekti",
    heroImage: "/images/projekti/stambena-zgrada-novi-sad/hero.jpg",
    heroImageAlt: "Stambena zgrada u Novom Sadu",
    meta: [
      { label: "Projekat", value: "Stambena zgrada u Novom Sadu" },
      { label: "Kategorija", value: "Visokogradnja / Stambeni objekti" },
      { label: "Lokacija", value: "Novi Sad, Srbija" },
    ],
    metaExpanded: [
      { label: "Tip radova", value: "Izgradnja stambene zgrade" },
    ],
    summaryShort:
      "U Novom Sadu smo izveli izgradnju stambene zgrade — od konstrukcije i fasade do završnih radova po projektu.",
    summaryParagraphs: [
      "Projekat stambene zgrade u Novom Sadu obuhvatio je kompletne građevinske radove tipične za urbanu visokogradnju: konstrukciju, fasadne i unutrašnje radove.",
      "Radove smo vodili uz poštovanje projekta, rokova i standarda kvaliteta koji kupci i investitori očekuju od savremenog stambenog objekta.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/stambena-zgrada-novi-sad",
      8,
      "Stambena zgrada Novi Sad",
    ),
  },
  {
    slug: "parterna-uredenja",
    title: "Parterna uređenja",
    subtitle:
      "Parterni radovi na više lokacija: autobuska stanica Vrbas, PU Bubica, Žuta Voda i centar Ravnog Sela.",
    seoTitle: "Parterna uređenja",
    seoDescription:
      "Bauen — parterna uređenja: autobuska stanica Vrbas, PU Bubica, Žuta Voda i centar Ravnog Sela.",
    category: "Niskogradnja / Parterno uređenje",
    heroImage: "/images/projekti/parterna-uredenja/hero.jpg",
    heroImageAlt: "Parterno uređenje javnog prostora",
    meta: [
      { label: "Projekat", value: "Parterna uređenja na više lokacija" },
      { label: "Kategorija", value: "Niskogradnja / Parterno uređenje" },
      { label: "Lokacija", value: "Vrbas i okolina" },
    ],
    metaExpanded: [
      {
        label: "Lokacije",
        value:
          "Autobuska stanica Vrbas; PU Bubica; Žuta Voda; centar Ravnog Sela",
      },
      { label: "Tip radova", value: "Parterno uređenje javnih prostora" },
    ],
    summaryShort:
      "Parterna uređenja javnih i komunalnih prostora na više lokacija u Vrbasu i okolini — od autobuske stanice do centra Ravnog Sela.",
    summaryParagraphs: [
      "U okviru parternih uređenja realizovali smo radove na više lokacija: autobuskoj stanici u Vrbasu, predškolskoj ustanovi Bubica, lokalitetu Žuta Voda i centru Ravnog Sela.",
      "Radovi obuhvataju uređenje površina, pristupa i prateće infrastrukture javnog prostora — sa ciljem trajnog i funkcionalnog rešenja za lokalnu zajednicu.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/parterna-uredenja",
      23,
      "Parterna uređenja",
    ),
  },
  {
    slug: "kapela-u-kucuri",
    title: "Kapela u Kucuri",
    subtitle:
      "Izgradnja kapele na groblju u Kucuri — objekat sa tristesom za ispraćaj, predato 28. avgusta 2015.",
    seoTitle: "Kapela u Kucuri",
    seoDescription:
      "Bauen — izgradnja kapele na groblju u Kucuri za Opštinu Vrbas, vrednost radova 14 miliona dinara.",
    category: "Visokogradnja / Javni objekti",
    heroImage: "/images/projekti/kapela-kucura/hero.jpg",
    heroImageAlt: "Kapela na groblju u Kucuri",
    meta: [
      { label: "Projekat", value: "Kapela u Kucuri" },
      { label: "Kategorija", value: "Visokogradnja / Javni objekti" },
      { label: "Lokacija", value: "Kucura, opština Vrbas" },
    ],
    metaExpanded: [
      { label: "Datum", value: "28.08.2015." },
      { label: "Klijent", value: "Opština Vrbas" },
      { label: "Tip radova", value: "Izgradnja kapele na groblju u Kucuri" },
      { label: "Iznos", value: "14.000.000,00 din." },
    ],
    summaryShort:
      "Posle dugogodišnje izgradnje, kapela u Kucuri je završena i 28. avgusta, na seosku slavu Veliku Gospojinu, predata Kucuranima na upotrebu.",
    summaryParagraphs: [
      "Posle dugih godina izgradnje, kapela u Kucuri je konačno završena, a 28. avgusta na seosku slavu Veliku Gospojinu objekat je predat Kucuranima na upotrebu. Iz budžeta opštine Vrbas za izgradnju kapele, u okviru koje je i tristes za ispraćaj, izdvojeno je 14 miliona dinara.",
      "„Ovo je važna civilizacijska tekovina koja obezbeđuje da se preminuli sahranjuju iz objekta van kuće. Bio je poslednji trenutak za njegovu izgradnju… Kucurani moraju da imaju ovaj objekat, a ja im želim da ga što manje koriste,” rekao je dr Bratislav Kažić, predsednik opštine Vrbas, prilikom obilaska završnih radova na kapeli.",
    ],
    gallery: galleryFromFolder("/images/projekti/kapela-kucura", 8, "Kapela u Kucuri"),
  },
  {
    slug: "crkva-u-lovcencu",
    title: "Crkva u Lovćencu",
    subtitle:
      "Građevinski radovi na crkvi u Lovćencu — objekat od lokalnog i verskog značaja.",
    seoTitle: "Crkva u Lovćencu",
    seoDescription:
      "Bauen — građevinski radovi na crkvi u Lovćencu: izgradnja i završni radovi sakralnog objekta.",
    category: "Visokogradnja / Sakralni objekti",
    heroImage: "/images/projekti/crkva-lovcenac/hero.jpg",
    heroImageAlt: "Crkva u Lovćencu",
    meta: [
      { label: "Projekat", value: "Crkva u Lovćencu" },
      { label: "Kategorija", value: "Visokogradnja / Sakralni objekti" },
      { label: "Lokacija", value: "Lovćenac, Srbija" },
    ],
    metaExpanded: [
      { label: "Tip radova", value: "Građevinski radovi na sakralnom objektu" },
    ],
    summaryShort:
      "Na crkvi u Lovćencu izveli smo građevinske radove na sakralnom objektu od značaja za lokalnu zajednicu.",
    summaryParagraphs: [
      "Projekat crkve u Lovćencu obuhvatio je građevinske radove na sakralnom objektu — od konstrukcije i fasade do detalja koji zahtevaju posebnu pažnju i preciznost.",
      "Radovi na ovakvim objektima zahtevaju iskustvo, poštovanje projekta i poštovanje značaja objekta za vernike i lokalnu zajednicu.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/crkva-lovcenac",
      5,
      "Crkva u Lovćencu",
    ),
  },
  {
    slug: "saborni-hram-hristovog-vaznesenja-u-vrbasu",
    title: "Saborni hram Hristovog vaznesenja u Vrbasu",
    subtitle:
      "Izgradnja sabornog hrama — objekat od trajnog značaja za vernike i grad Vrbas.",
    seoTitle: "Saborni hram Vrbas",
    seoDescription:
      "Bauen — izgradnja sabornog hrama Hristovog vaznesenja u Vrbasu za Srpsku pravoslavnu crkvenu opštinu.",
    category: "Visokogradnja / Sakralni objekti",
    heroImage: "/images/projekti/saborni-hram-vrbas/hero.jpg",
    heroImageAlt: "Saborni hram Hristovog vaznesenja u Vrbasu",
    meta: [
      { label: "Projekat", value: "Saborni hram Hristovog vaznesenja" },
      { label: "Kategorija", value: "Visokogradnja / Sakralni objekti" },
      { label: "Lokacija", value: "Vrbas, Srbija" },
    ],
    metaExpanded: [
      { label: "Datum", value: "18.09.2007." },
      { label: "Klijent", value: "Srpska pravoslavna crkvena opština" },
      { label: "Tip radova", value: "Izgradnja sabornog hrama Hristovog vaznesenja" },
      { label: "Iznos", value: "54.055.858,90 din." },
    ],
    summaryShort:
      "Izgradnja sabornog hrama Hristovog vaznesenja u Vrbasu bila je jedan od naših najznačajnijih projekata — objekat trajne vrednosti za vernike i grad.",
    summaryParagraphs: [
      "Ovaj projekat bio je od presudnog značaja za našu firmu i predstavljao je prekretnicu u poslovanju. Bez ikakve sumnje to je bio naš najveći projekat do tada, a zbog važnosti objekta predstavlja naše nasleđe. Kao porodični ljudi koji neguju tradiciju, biti deo ovog projekta bilo je velika čast i obaveza. Ovaj hram biće mesto okupljanja za hiljade vernika vekovima unapred.",
      "Prvi put smo radili objekat ovog tipa i to je bio najveći izazov u dotadašnjem poslovanju. Sveštenstvo Srpske pravoslavne crkvene opštine prenelo nam je želje i zamisli, a mi smo, po njihovim rečima, premašili očekivanja i sagradili velelepni hram. Ostali smo u odličnim odnosima sa sveštenstvom, a saradnja traje i danas.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/saborni-hram-vrbas",
      11,
      "Saborni hram Vrbas",
    ),
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectPath(slug: string): string {
  return `/projekti/${slug}`;
}

/** Stari WordPress slugovi → novi (za statičke redirect stranice). */
export const legacyProjectRedirects: Record<string, string> = {
  "gradjevinski-radovi-balkanski-tok": "magistralni-gasovod-balkanski-tok",
  "radovi-auto-put-milos-veliki": "nadvoznjak-na-auto-putu-milos-veliki",
  "asfaltna-baza-extra-auto": "asfaltna-baza-za-extra-auto",
};
