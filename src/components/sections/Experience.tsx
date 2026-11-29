"use client";

import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { useTranslations } from "@/i18n";
import { Titulo } from "../ui/Titulo";

const internships = [
  {
    key: "firstInternship",
    contributions: [
      { key: "website", href: "https://municerroazul.gob.pe/", external: true },
      { key: "busControl", href: "/projects/buscontrol-qr", external: false },
    ],
  },
  {
    key: "secondInternship",
    contributions: [
      { key: "mesaDePartes", href: "/projects/mesa-de-partes", external: false },
    ],
  },
] as const;

export default function ExperienceSection({ isSection = true }: { isSection?: boolean }) {
  const { t } = useTranslations();
  const { role, organization, department } = t.experience;
  const RoleHeading = isSection ? "h3" : "h2";
  const ContributionHeading = isSection ? "h4" : "h3";

  return (
    <section
      id={isSection ? "experiencia" : undefined}
      aria-labelledby="experience-title"
      tabIndex={isSection ? -1 : undefined}
      className="scroll-mt-24 py-10"
    >
      <Titulo
        id="experience-title"
        as={isSection ? "h2" : "h1"}
        text={t.sections.experience}
        isSection={isSection}
        className="max-w-1/2 section-rule-tip"
      />

      <div className="space-y-5">
        {internships.map(({ key, contributions }) => {
          const { label, period } = t.experience[key];

          return (
            <article key={key} className="grid gap-6 rounded-lg border border-theme bg-surface p-5 sm:p-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10 lg:p-9">
              <header>
                <RoleHeading className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {role}
                </RoleHeading>
                <p className="mt-2 font-medium">{organization}</p>
                <p className="mt-1 text-sm text-muted">{department}</p>
                <div className="mt-5 space-y-1 text-sm">
                  <p className="font-[family-name:var(--font-geist-mono)] text-secondary">{period}</p>
                  <p className="text-muted">{label}</p>
                </div>
              </header>

              <ul className="border-t border-theme pt-5 md:border-t-0 md:border-s md:ps-6 md:pt-0 lg:ps-10">
                {contributions.map(({ key, href, external }) => {
                  const { title, stack, description, linkLabel } = t.experience[key];
                  const Arrow = external ? FiArrowUpRight : FiArrowRight;

                  return (
                    <li key={key} className="border-theme not-first:mt-4 not-first:border-t not-first:pt-5">
                      <ContributionHeading className="font-semibold">{title}</ContributionHeading>
                      <p className="mt-1 text-sm text-secondary">{stack}</p>
                      <div className="mt-2 max-w-prose space-y-2 leading-relaxed text-muted">
                        {description.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                      <Link
                        href={href}
                        className="mt-1 inline-flex min-h-11 max-w-full items-center gap-2 text-sm font-medium text-secondary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--secondary))]"
                      >
                        {linkLabel}
                        <Arrow aria-hidden className="shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
