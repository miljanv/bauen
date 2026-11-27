"use client";

import { useMemo, useState } from "react";

import { ProjectShowcaseCard } from "@/components/project-showcase-card";
import { Reveal } from "@/components/reveal";
import { SiteContainer } from "@/components/site-container";
import {
  getProjectPath,
  getProjectsByCategory,
  projectCategories,
  type ProjectCategorySlug,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

type FilterId = "svi" | ProjectCategorySlug;

const ALL_FILTER = {
  slug: "svi" as const,
  label: "Svi projekti",
  description:
    "Pregled realizovanih projekata Bauen-a — visokogradnja, niskogradnja, restauracija i specijalni projekti širom Srbije.",
};

const filters: {
  slug: FilterId;
  label: string;
  description: string;
}[] = [
  ALL_FILTER,
  ...projectCategories.map(({ slug, label, description }) => ({
    slug,
    label,
    description,
  })),
];

export function ProjektiPortfolio() {
  const [active, setActive] = useState<FilterId>("svi");
  const activeCopy = filters.find((f) => f.slug === active) ?? ALL_FILTER;

  const showcaseProjects = useMemo(() => {
    return getProjectsByCategory(active).map((p, index) => ({
      slug: p.slug,
      title: p.title,
      description: p.summaryShort,
      image: p.heroImage,
      alt: p.heroImageAlt,
      reverse: index % 2 === 1,
    }));
  }, [active]);

  return (
    <section className="overflow-x-hidden bg-background py-20 md:py-28">
      <SiteContainer>
        <Reveal variant="fade-up" duration={1000}>
          <div
            className="-mx-4 flex flex-nowrap gap-0 overflow-x-auto border-b border-white/10 px-4 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:w-full lg:justify-between lg:overflow-visible lg:px-0"
            role="tablist"
            aria-label="Kategorije projekata"
          >
            {filters.map(({ slug, label }) => {
              const selected = active === slug;
              return (
                <button
                  key={slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`projekti-tab-${slug}`}
                  aria-controls={`projekti-panel-${slug}`}
                  onClick={() => setActive(slug)}
                  className={cn(
                    "relative shrink-0 cursor-pointer whitespace-nowrap border-b-2 border-transparent px-3 py-6 font-sans text-xl font-normal transition-colors md:px-5",
                    selected
                      ? "text-primary after:absolute after:-inset-x-1 after:bottom-0 after:z-1 after:border-b-2 after:border-primary md:after:-inset-x-2"
                      : "text-neutral-600 hover:text-neutral-400",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <p
            id={`projekti-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`projekti-tab-${active}`}
            className="font-sans mt-6 text-lg font-normal leading-[1.2] md:mt-8 md:text-xl"
          >
            {activeCopy.description}
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-24 md:mt-24 md:gap-32 lg:gap-40">
          {showcaseProjects.map((p) => (
            <Reveal key={p.slug} variant="fade-up" duration={1000}>
              <ProjectShowcaseCard
                image={p.image}
                alt={p.alt}
                title={p.title}
                description={p.description}
                href={getProjectPath(p.slug)}
                reverse={p.reverse}
                animate={false}
              />
            </Reveal>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
