export type ProjectMetaRow = {
  label: string;
  value: string;
};

export type ProjectGalleryItem = {
  src: string;
  alt: string;
  layout: "half" | "full";
};

export type ProjectCategorySlug =
  | "visokogradnja"
  | "niskogradnja"
  | "restauracija"
  | "specijalni";

export type ProjectCategory = {
  slug: ProjectCategorySlug;
  label: string;
  description: string;
};

/** Primarne kategorije portfolija — svaki projekat ima tačno jednu. */
export const projectCategories: readonly ProjectCategory[] = [
  {
    slug: "visokogradnja",
    label: "Visokogradnja",
    description:
      "Stambeni, poslovni, sportski, javni i sakralni objekti — od konstrukcije do završnih radova.",
  },
  {
    slug: "niskogradnja",
    label: "Niskogradnja",
    description:
      "Saobraćajna infrastruktura i uređenje površina — nadvožnjaci, auto-putevi i parterna uređenja javnih prostora.",
  },
  {
    slug: "restauracija",
    label: "Restauracija i održavanje",
    description:
      "Obnova i građevinski radovi na postojećim objektima — restauracija, sanacija i održavanje radi produženja veka trajanja.",
  },
  {
    slug: "specijalni",
    label: "Specijalni projekti",
    description:
      "Gasna infrastruktura, industrijski platou i zahtevni specijalistički radovi — gasovodi, interkonektori, stanice i fabrički lokaliteti.",
  },
] as const;

const categoryBySlug = Object.fromEntries(
  projectCategories.map((c) => [c.slug, c]),
) as Record<ProjectCategorySlug, ProjectCategory>;

export function getProjectCategory(
  slug: ProjectCategorySlug,
): ProjectCategory {
  return categoryBySlug[slug];
}

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  /** Primarna kategorija (slug + label). */
  category: Pick<ProjectCategory, "slug" | "label">;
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

function cat(
  slug: ProjectCategorySlug,
): Pick<ProjectCategory, "slug" | "label"> {
  const { slug: s, label } = getProjectCategory(slug);
  return { slug: s, label };
}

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
    slug: "podzemna-stanica-gasa-banatski-dvor",
    title: "Podzemna stanica gasa, Banatski Dvor",
    subtitle:
      "Građevinski i armirački radovi na podzemnoj gasnoj stanici u Banatskom Dvoru.",
    seoTitle: "Podzemna stanica gasa Banatski Dvor",
    seoDescription:
      "Bauen — podzemna stanica gasa u Banatskom Dvoru: armirački, betonski i građevinski radovi 2026.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/podzemna-stanica-gasa-banatski-dvor/hero.jpg",
    heroImageAlt: "Armirački radovi na podzemnoj stanici gasa u Banatskom Dvoru",
    featured: true,
    meta: [
      { label: "Projekat", value: "Podzemna stanica gasa" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Banatski Dvor, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2026" },
      { label: "Tip radova", value: "Armirački, betonski i građevinski radovi" },
    ],
    summaryShort:
      "Na lokalitetu u Banatskom Dvoru izvodimo radove na podzemnoj stanici gasa — od armature i oplate do betonskih i pratećih građevinskih radova.",
    summaryParagraphs: [
      "Projekat podzemne stanice gasa u Banatskom Dvoru obuhvata armiračke, betonske i građevinske radove na objektu energetske infrastrukture.",
      "Radovi se izvode uz poštovanje bezbednosnih standarda na gasnom lokalitetu i usklađenu dinamiku sa investitorom.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/podzemna-stanica-gasa-banatski-dvor",
      20,
      "Podzemna stanica gasa Banatski Dvor",
    ),
  },
  {
    slug: "interkonektor-nis",
    title:
      "Inženjerska zaštita radnog pojasa gasovoda MG10 Niš – Dimitrovgrad",
    subtitle:
      "Interkonektor Bugarska – Srbija — deonica od km 25+400 do km 38+675.",
    seoTitle: "Interkonektor MG10 Niš – Dimitrovgrad",
    seoDescription:
      "Bauen — inženjerska zaštita radnog pojasa gasovoda MG10 Niš – Dimitrovgrad (Interkonektor Bugarska – Srbija): sanacija klizišta, stabilizacija i pošumljavanje.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/interkonektor-nis/hero.jpg",
    heroImageAlt:
      "Radovi na inženjerskoj zaštiti radnog pojasa gasovoda MG10 Niš – Dimitrovgrad",
    featured: true,
    meta: [
      { label: "Projekat", value: "MG10 Niš – Dimitrovgrad" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Niš – Dimitrovgrad, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2025" },
      {
        label: "Tip radova",
        value:
          "Inženjerska zaštita radnog pojasa, sanacija klizišta, pošumljavanje",
      },
      { label: "Deonica", value: "km 25+400 — km 38+675" },
      {
        label: "Gasovod",
        value: "Dvosmerni magistralni gasovod MG10 (Interkonektor Bugarska – Srbija)",
      },
    ],
    summaryShort:
      "Projekat inženjerske zaštite radnog pojasa gasovoda na deonici od km 25+400 do km 38+675, u okviru dvosmernog magistralnog gasovoda MG10 Niš – Dimitrovgrad (Interkonektor Bugarska – Srbija).",
    summaryParagraphs: [
      "Projekat inženjerske zaštite radnog pojasa gasovoda na deonici od km 25+400 do km 38+675, u okviru dvosmernog magistralnog gasovoda MG10 Niš – Dimitrovgrad, predstavlja jedan od značajnijih projekata u dosadašnjem poslovanju naše kompanije.",
      "Učešće na ovom projektu za našu firmu predstavlja posebno značajno iskustvo, imajući u vidu njegov strateški značaj za unapređenje gasne infrastrukture i povezivanje gasnih sistema Srbije i Bugarske.",
      "U okviru projekta izvodili smo radove na inženjerskoj zaštiti radnog pojasa gasovoda, sanaciji i stabilizaciji klizišta, kao i radove na pošumljavanju i uređenju terena. Poseban značaj dat je primeni odgovarajućih tehničkih rešenja za zaštitu terena, sprečavanje daljeg razvoja erozionih procesa i obezbeđivanje dugoročne stabilnosti područja duž trase gasovoda.",
      "Realizacijom ovih radova doprineli smo bezbednosti i očuvanju gasne infrastrukture, kao i sanaciji i unapređenju prostora obuhvaćenog izvođenjem radova.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/interkonektor-nis",
      24,
      "Interkonektor MG10 Niš – Dimitrovgrad",
    ),
  },
  {
    slug: "primopredajna-stanica-banatski-dvor",
    title: "Primopredajna stanica, Banatski Dvor",
    subtitle:
      "Izgradnja i građevinski radovi na primopredajnoj gasnoj stanici u Banatskom Dvoru.",
    seoTitle: "Primopredajna stanica Banatski Dvor",
    seoDescription:
      "Bauen — primopredajna stanica gasa u Banatskom Dvoru: građevinski radovi 2025.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/primopredajna-stanica-banatski-dvor/hero.jpg",
    heroImageAlt: "Primopredajna gasna stanica Banatski Dvor",
    featured: true,
    meta: [
      { label: "Projekat", value: "Primopredajna stanica" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Banatski Dvor, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2025" },
      { label: "Tip radova", value: "Građevinski radovi na gasnoj stanici" },
    ],
    summaryShort:
      "U Banatskom Dvoru realizovali smo građevinske radove na primopredajnoj gasnoj stanici — objekat ključan za prijem i predaju gasa.",
    summaryParagraphs: [
      "Primopredajna stanica u Banatskom Dvoru zahtevala je precizne građevinske radove na objektu i pratećoj infrastrukturi gasnog sistema.",
      "Radovi su vođeni uz stroge bezbednosne procedure i usklađivanje sa tehnološkim zahtevima postrojenja.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/primopredajna-stanica-banatski-dvor",
      15,
      "Primopredajna stanica Banatski Dvor",
    ),
  },
  {
    slug: "radovi-na-platou-sunoko-vrbas",
    title: "Radovi na platou, Sunoko, Vrbas",
    subtitle:
      "Građevinski radovi na industrijskom platou Sunoko u Vrbasu.",
    seoTitle: "Plato Sunoko Vrbas",
    seoDescription:
      "Bauen — radovi na industrijskom platou Sunoko u Vrbasu 2025.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/radovi-na-platou-sunoko-vrbas/hero.jpg",
    heroImageAlt: "Radovi na industrijskom platou Sunoko u Vrbasu",
    featured: true,
    meta: [
      { label: "Projekat", value: "Radovi na platou Sunoko" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Vrbas, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2025" },
      { label: "Klijent", value: "Sunoko" },
      { label: "Tip radova", value: "Građevinski radovi na industrijskom platou" },
    ],
    summaryShort:
      "Na lokalitetu Sunoko u Vrbasu izveli smo građevinske radove na industrijskom platou — priprema, betoniranje i prateći radovi.",
    summaryParagraphs: [
      "Projekat radova na platou Sunoko u Vrbasu obuhvatio je zemljane, betonske i prateće građevinske radove na industrijskom kompleksu.",
      "Organizacija na aktivnom postrojenju zahtevala je usklađivanje sa radom fabrike i jasnu kontrolu faza na terenu.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/radovi-na-platou-sunoko-vrbas",
      13,
      "Radovi na platou Sunoko Vrbas",
    ),
  },
  {
    slug: "mrs-gospodinci",
    title: "Glavna merno-regulaciona stanica, Gospođinci",
    subtitle:
      "Građevinski radovi na glavnoj merno-regulacionoj stanici (MRS) u Gospođincima.",
    seoTitle: "MRS Gospođinci",
    seoDescription:
      "Bauen — glavna merno-regulaciona stanica u Gospođincima: građevinski radovi 2024.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/mrs-gospodinci/hero.jpg",
    heroImageAlt: "Radovi na MRS u Gospođincima",
    meta: [
      { label: "Projekat", value: "Glavna merno-regulaciona stanica (MRS)" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Gospođinci, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2024" },
      { label: "Tip radova", value: "Građevinski radovi na MRS" },
    ],
    summaryShort:
      "U Gospođincima smo izveli građevinske radove na glavnoj merno-regulacionoj stanici — iskop, betonski radovi i prateća infrastruktura.",
    summaryParagraphs: [
      "Glavna merno-regulaciona stanica u Gospođincima deo je gasne infrastrukture i zahteva precizne građevinske radove oko objekata i podzemnih instalacija.",
      "Na terenu smo kombinovali mehanizaciju, betonske i armiračke radove uz poštovanje projekta i bezbednosti na gasnom lokalitetu.",
    ],
    gallery: galleryFromFolder("/images/projekti/mrs-gospodinci", 5, "MRS Gospođinci"),
  },
  {
    slug: "plato-km-mont-vrbas",
    title: "Plato KM Mont, Vrbas",
    subtitle:
      "Uređenje i građevinski radovi na platou KM Mont u Vrbasu.",
    seoTitle: "Plato KM Mont Vrbas",
    seoDescription:
      "Bauen — građevinski radovi na platou KM Mont u Vrbasu 2024.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/plato-km-mont-vrbas/hero.jpg",
    heroImageAlt: "Radovi na platou KM Mont u Vrbasu",
    meta: [
      { label: "Projekat", value: "Plato KM Mont" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Vrbas, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2024" },
      { label: "Tip radova", value: "Građevinski radovi na industrijskom platou" },
    ],
    summaryShort:
      "Na platou KM Mont u Vrbasu realizovali smo građevinske radove na industrijskoj površini i pratećoj infrastrukturi.",
    summaryParagraphs: [
      "Projekat platoa KM Mont obuhvatio je građevinske radove namenjene funkcionisanju industrijskog kompleksa u Vrbasu.",
      "Radovi su izvedeni uz usklađivanje sa potrebama investitora i dinamikom lokaliteta.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/plato-km-mont-vrbas",
      5,
      "Plato KM Mont Vrbas",
    ),
  },
  {
    slug: "fabrika-alkohola-kovacica",
    title: "Fabrika alkohola, Kovačica — temelji za silose",
    subtitle:
      "Temelji i armiranobetonski radovi za silose u fabrici alkohola u Kovačici.",
    seoTitle: "Fabrika alkohola Kovačica",
    seoDescription:
      "Bauen — temelji za silose u fabrici alkohola u Kovačici: armirački i betonski radovi 2024.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/fabrika-alkohola-kovacica/hero.jpg",
    heroImageAlt: "Temelji i oplata za silose u fabrici alkohola u Kovačici",
    meta: [
      { label: "Projekat", value: "Fabrika alkohola — temelji za silose" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Kovačica, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2024" },
      { label: "Tip radova", value: "Temelji, armatura i beton za silose" },
    ],
    summaryShort:
      "U fabrici alkohola u Kovačici izveli smo armiranobetonske radove na temeljima za silose — oplata, armatura i betoniranje.",
    summaryParagraphs: [
      "Projekat u Kovačici fokusiran je na temeljne konstrukcije za silose: priprema, armatura, oplata i betoniranje u skladu sa projektom.",
      "Radovi su izvedeni uz kontrolu kvaliteta betona i preciznost dimenzija neophodnu za industrijske silose.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/fabrika-alkohola-kovacica",
      6,
      "Fabrika alkohola Kovačica",
    ),
  },
  {
    slug: "kotlarnica-sunoko-vrbas",
    title: "Kotlarnica, Sunoko, Vrbas",
    subtitle:
      "Građevinski radovi na kotlarnici u kompleksu Sunoko u Vrbasu.",
    seoTitle: "Kotlarnica Sunoko Vrbas",
    seoDescription:
      "Bauen — građevinski radovi na kotlarnici Sunoko u Vrbasu 2023.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/kotlarnica-sunoko-vrbas/hero.jpg",
    heroImageAlt: "Radovi na kotlarnici Sunoko u Vrbasu",
    meta: [
      { label: "Projekat", value: "Kotlarnica Sunoko" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Vrbas, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2023" },
      { label: "Klijent", value: "Sunoko" },
      { label: "Tip radova", value: "Građevinski radovi na kotlarnici" },
    ],
    summaryShort:
      "U kompleksu Sunoko u Vrbasu realizovali smo građevinske radove na kotlarnici — objekat od značaja za energetsku infrastrukturu fabrike.",
    summaryParagraphs: [
      "Radovi na kotlarnici Sunoko obuhvatili su građevinske faze na objektu i pratećim konstrukcijama unutar industrijskog kompleksa.",
      "Izvođenje je usklađeno sa zahtevima postrojenja i bezbednosnim procedurama na lokalitetu.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/kotlarnica-sunoko-vrbas",
      9,
      "Kotlarnica Sunoko Vrbas",
    ),
  },
  {
    slug: "gasifikacija-sunoko-vrbas",
    title: "Gasifikacija, Sunoko, Vrbas",
    subtitle:
      "Građevinski radovi u okviru gasifikacije kompleksa Sunoko u Vrbasu.",
    seoTitle: "Gasifikacija Sunoko Vrbas",
    seoDescription:
      "Bauen — radovi na gasifikaciji kompleksa Sunoko u Vrbasu 2023.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/gasifikacija-sunoko-vrbas/hero.jpg",
    heroImageAlt: "Radovi na gasifikaciji Sunoko u Vrbasu",
    meta: [
      { label: "Projekat", value: "Gasifikacija Sunoko" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Vrbas, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2023" },
      { label: "Klijent", value: "Sunoko" },
      { label: "Tip radova", value: "Građevinski radovi na gasifikaciji" },
    ],
    summaryShort:
      "U okviru gasifikacije kompleksa Sunoko u Vrbasu izveli smo građevinske radove potrebne za gasnu infrastrukturu postrojenja.",
    summaryParagraphs: [
      "Projekat gasifikacije Sunoko obuhvatio je građevinske radove vezane za uvođenje i uređenje gasne infrastrukture na industrijskom lokalitetu.",
      "Radovi su vođeni uz koordinaciju sa tehnološkim fazama projekta i bezbednosnim zahtevima gasnih instalacija.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/gasifikacija-sunoko-vrbas",
      4,
      "Gasifikacija Sunoko Vrbas",
    ),
  },
  {
    slug: "uklanjanje-objekta-horgos-vrska-cuka",
    title: "Uklanjanje objekta u pojasu gasovodne cevi, Horgoš — Vrška Čuka",
    subtitle:
      "Uklanjanje objekta u zaštitnom pojasu gasovoda na deonici Horgoš — Vrška Čuka.",
    seoTitle: "Uklanjanje objekta Horgoš — Vrška Čuka",
    seoDescription:
      "Bauen — uklanjanje objekta u pojasu gasovodne cevi Horgoš — Vrška Čuka 2022.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/uklanjanje-objekta-horgos-vrska-cuka/hero.jpg",
    heroImageAlt: "Uklanjanje objekta u pojasu gasovoda Horgoš — Vrška Čuka",
    meta: [
      { label: "Projekat", value: "Uklanjanje objekta u pojasu gasovoda" },
      { label: "Kategorija", value: cat("specijalni").label },
      { label: "Lokacija", value: "Horgoš — Vrška Čuka, Srbija" },
    ],
    metaExpanded: [
      { label: "Godina", value: "2022" },
      { label: "Tip radova", value: "Uklanjanje objekta u zaštitnom pojasu" },
    ],
    summaryShort:
      "Na deonici Horgoš — Vrška Čuka izveli smo uklanjanje objekta u zaštitnom pojasu gasovodne cevi, uz poštovanje propisa za rad u blizini gasovoda.",
    summaryParagraphs: [
      "Radovi u pojasu gasovodne cevi zahtevaju posebne procedure i preciznu organizaciju. Na deonici Horgoš — Vrška Čuka uklonjen je objekat koji je bio u konfliktu sa zaštitnim pojasom.",
      "Tim je radio uz usklađivanje sa nadležnim službama i bezbednosnim zahtevima rada u blizini gasne infrastrukture.",
    ],
    gallery: galleryFromFolder(
      "/images/projekti/uklanjanje-objekta-horgos-vrska-cuka",
      3,
      "Uklanjanje objekta Horgoš — Vrška Čuka",
    ),
  },
  {
    slug: "magistralni-gasovod-balkanski-tok",
    title: "Građevinski radovi na magistralnom toku gasovoda „Balkanski tok“",
    subtitle:
      "Magistralni gasovod „Balkanski tok“, deo „Turskog toka“ — 403 km trase od Zaječara do Horgoša.",
    seoTitle: "Magistralni gasovod Balkanski tok",
    seoDescription:
      "Bauen — građevinski radovi na magistralnom gasovodu Balkanski tok: merne i blok ventil stanice i kompresorska stanica u Žabarima.",
    category: cat("specijalni"),
    heroImage: "/images/projekti/balkanski-tok/hero.jpg",
    heroImageAlt: "Kompresorska stanica i objekti magistralnog gasovoda Balkanski tok",
    heroObjectPosition: "center 35%",
    featured: false,
    meta: [
      { label: "Projekat", value: "Balkanski tok / Turski tok" },
      { label: "Kategorija", value: cat("specijalni").label },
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
    category: cat("niskogradnja"),
    heroImage: "/images/projekti/milos-veliki/hero.jpg",
    heroImageAlt: "Stubovi i krakovi nadvožnjaka na auto-putu Miloš Veliki",
    meta: [
      { label: "Projekat", value: "Nadvožnjak — auto-put „Miloš Veliki“" },
      { label: "Kategorija", value: cat("niskogradnja").label },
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
    category: cat("specijalni"),
    heroImage: "/images/projekti/extra-auto/hero.jpg",
    heroImageAlt: "Gradilište asfaltne baze Extra Auto",
    meta: [
      { label: "Projekat", value: "Asfaltna baza Extra Auto" },
      { label: "Kategorija", value: cat("specijalni").label },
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
    category: cat("visokogradnja"),
    heroImage: "/images/projekti/zmajevo/hero.jpg",
    heroImageAlt: "Sportski centar Zmajevo — objekat i teren",
    meta: [
      { label: "Projekat", value: "Sportski centar „Zmajevo“" },
      { label: "Kategorija", value: cat("visokogradnja").label },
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
    category: cat("visokogradnja"),
    heroImage: "/images/projekti/stambeno-poslovni/hero.jpg",
    heroImageAlt: "Stambeno-poslovni objekat u izgradnji",
    meta: [
      { label: "Projekat", value: "Stambeno-poslovni objekat" },
      { label: "Kategorija", value: cat("visokogradnja").label },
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
    category: cat("visokogradnja"),
    heroImage: "/images/projekti/stambena-zgrada-novi-sad/hero.jpg",
    heroImageAlt: "Stambena zgrada u Novom Sadu",
    meta: [
      { label: "Projekat", value: "Stambena zgrada u Novom Sadu" },
      { label: "Kategorija", value: cat("visokogradnja").label },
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
    category: cat("niskogradnja"),
    heroImage: "/images/projekti/parterna-uredenja/hero.jpg",
    heroImageAlt: "Parterno uređenje javnog prostora",
    meta: [
      { label: "Projekat", value: "Parterna uređenja na više lokacija" },
      { label: "Kategorija", value: cat("niskogradnja").label },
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
    category: cat("visokogradnja"),
    heroImage: "/images/projekti/kapela-kucura/hero.jpg",
    heroImageAlt: "Kapela na groblju u Kucuri",
    meta: [
      { label: "Projekat", value: "Kapela u Kucuri" },
      { label: "Kategorija", value: cat("visokogradnja").label },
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
    category: cat("restauracija"),
    heroImage: "/images/projekti/crkva-lovcenac/hero.jpg",
    heroImageAlt: "Crkva u Lovćencu",
    meta: [
      { label: "Projekat", value: "Crkva u Lovćencu" },
      { label: "Kategorija", value: cat("restauracija").label },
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
    category: cat("visokogradnja"),
    heroImage: "/images/projekti/saborni-hram-vrbas/hero.jpg",
    heroImageAlt: "Saborni hram Hristovog vaznesenja u Vrbasu",
    meta: [
      { label: "Projekat", value: "Saborni hram Hristovog vaznesenja" },
      { label: "Kategorija", value: cat("visokogradnja").label },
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

export function getProjectsByCategory(
  slug: ProjectCategorySlug | "svi",
): Project[] {
  if (slug === "svi") return projects;
  return projects.filter((p) => p.category.slug === slug);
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
