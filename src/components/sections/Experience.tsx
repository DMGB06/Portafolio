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
  const OrganizationHeading = isSection ? "h3" : "h2";
  const PracticeHeading = isSection ? "h4" : "h3";
  const ContributionHeading = isSection ? "h5" : "h4";

  return (
    <section
      id={isSection ? "experiencia" : undefined}
      aria-labelledby="experience-title"
      tabIndex={isSection ? -1 : undefined}
      className="scroll-mt-24"
    >
      <Titulo
        id="experience-title"
        as={isSection ? "h2" : "h1"}
        text={t.sections.experience}
        isSection={isSection}
        className="max-w-1/2 section-rule-tip"
      />

      <section aria-labelledby="experience-organization">
        <header className="mb-5 sm:mb-6">
          <OrganizationHeading
            id="experience-organization"
            className="text-xl font-semibold tracking-tight sm:text-2xl"
          >
            {organization}
          </OrganizationHeading>
          <p className="mt-2 font-medium">{role}</p>
          <p className="mt-1 text-sm text-muted">{department}</p>
        </header>

        <ol role="list" className="grid gap-5 sm:gap-6">
          {internships.map(({ key, contributions }) => {
            const { label, period } = t.experience[key];

            return (
              <li
                key={key}
                className="grid gap-5 rounded-lg border border-theme bg-surface p-5 sm:p-7 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] lg:gap-7 lg:px-9"
              >
                <div>
                  <PracticeHeading className="text-lg font-semibold">{label}</PracticeHeading>
                  <p className="mt-2 font-[family-name:var(--font-geist-mono)] text-sm text-secondary">
                    {period}
                  </p>
                </div>

                <ul className="grid gap-5 border-t border-theme pt-5 md:border-s md:border-t-0 md:ps-6 md:pt-0 lg:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
                  {contributions.map(({ key, href, external }) => {
                    const { title, stack, description, linkLabel } = t.experience[key];
                    const Arrow = external ? FiArrowUpRight : FiArrowRight;

                    return (
                      <li
                        key={key}
                        className="border-theme not-first:border-t not-first:pt-5 lg:not-first:border-s lg:not-first:border-t-0 lg:not-first:ps-5 lg:not-first:pt-0"
                      >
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
              </li>
            );
          })}
        </ol>
      </section>
    </section>
  );
}
