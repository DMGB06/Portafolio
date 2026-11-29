"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Titulo } from "@/components/ui/Titulo";
import { getProjects } from "@/data/portfolio";
import { useTranslations } from "@/i18n";
import "./catalog.css";

export default function Projects() {
  const { locale, t } = useTranslations();
  const [filter, setFilter] = useState("all");
  const projects = getProjects(locale);
  const filters = [
    { key: "all", label: t.projects.allTypes },
    { key: "web", label: t.projects.typeWeb },
    { key: "mobile", label: t.projects.typeMobile },
  ];
  const visible = projects.filter(project => filter === "all" || project.type === filter);

  return (
    <section className="catalog content-shell pt-10">
      <header className="catalog-header">
        <Titulo as="h1" text={t.sections.projects} isSection={false} className="max-w-1/2" />
        <div className="catalog-filters" role="group" aria-label={t.sections.projects}>
          {filters.filter(({ key }) => key === "all" || projects.some(p => p.type === key)).map(({ key, label }) => (
            <button key={key} type="button" aria-pressed={key === filter} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
      </header>

      <ul className="catalog-grid">
        {visible.map((project) => {
          const isMobile = project.type === "mobile";
          const featured = project.slug === "buscontrol-qr";

          return (
            <li key={project.slug} className={featured ? "catalog-featured" : undefined}>
              <Link className="catalog-entry" href={`/projects/${project.slug}`}>
                <div className="catalog-preview" data-type={project.type}>
                  {project.images.slice(0, isMobile ? 2 : 1).map((src, index) => (
                    <div key={src} className="catalog-shot">
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes={isMobile ? "(min-width: 650px) 185px, 34vw" : "(min-width: 1024px) 300px, (min-width: 650px) 42vw, 84vw"}
                        preload={featured && index === 0}
                        unoptimized={Boolean(project.originalScreenshotSizes?.[index])}
                      />
                    </div>
                  ))}
                </div>
                <div className="catalog-content">
                  <span className="catalog-type">{isMobile ? t.projects.typeMobile : t.projects.typeWeb}</span>
                  <h2>{project.title}</h2>
                  <p>{project.shortDescription}</p>
                  <span className="catalog-action" aria-hidden>
                    {t.projects.viewCase}
                    <FiArrowRight />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
