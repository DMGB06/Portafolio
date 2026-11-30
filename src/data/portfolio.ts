import type { Project, PersonalInfo, Skill, ProjectLocalizedFields } from "@/types";
import type { Locale, Dictionary } from "@/i18n";
import { getDictionary } from "@/i18n";
import {
  SiAmazonwebservices,
  SiAngular,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiPython,
  SiReact,
  SiExpo,
  SiSupabase,
  SiKubernetes,
  SiNodedotjs,
  SiNestjs,
  SiDocker,
  SiPostman,
  SiFigma,
  SiPostgresql,
  SiNotion,
  SiExpress,
  SiGit,
} from "react-icons/si";

export const personalInfo: PersonalInfo[] = [
  {
    shortName: "Denilson",
    name: "Denilson Godoy Bautista Denilson",
    role: "Ingeniero de Sistemas",
    universidad: "Universidad nacional de cañete",
    github: "https://github.com/DMGB06",
    linkedin: "https://www.linkedin.com/in/denilson-miguel-godoy-bautista/",
    email: "",
    instagram: "https://www.instagram.com/denilson_6_gd/",
  },
];

export type SkillCategoryKey = keyof Dictionary["skills"]["categories"];

export const skillCategories: Record<SkillCategoryKey, Skill[]> = {
  languages: [
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "Python", icon: SiPython, color: "#3776AB" },
  ],
  frontend: [
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    { name: "Angular", icon: SiAngular, color: "#DD0031" },
    { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  ],
  mobile: [
    { name: "React Native", icon: SiReact, color: "#61DAFB" },
    { name: "Expo", icon: SiExpo, color: "#000000" },
  ],
  backend: [
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
    { name: "Express", icon: SiExpress, color: "#000000" },
    { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  ],
  devops: [
    { name: "AWS", icon: SiAmazonwebservices, color: "#CC7A00" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
    { name: "Git", icon: SiGit, color: "#F05032" },
  ],
  tools: [
    { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    { name: "Notion", icon: SiNotion, color: "#000000" },
  ],
};

/** Fixed project data (URLs, images, tech). Localized copy lives in i18n JSON. */
type ProjectCatalogItem = Omit<Project, ProjectLocalizedFields> & {
  /** Start second of each video chapter, same order as i18n chapters */
  chapterTimes?: number[];
};

type ProjectItemKey = keyof Dictionary["projects"]["items"];

const projectCatalog: ProjectCatalogItem[] = [
  {
    id: 1,
    slug: "buscontrol-qr",
    type: "mobile",
    images: [
      "/projects/control-asistencia/bus-14.webp",
      "/projects/control-asistencia/bus-41.webp",
      "/projects/control-asistencia/bus-26.webp",
      "/projects/control-asistencia/bus-70.webp",
    ],
    clip: "/projects/control-asistencia/cerrobus-clip.mp4",
    video: "/projects/control-asistencia/cerrobus-demo.mp4",
    chapterTimes: [0, 12, 20, 28, 40, 52, 64, 76],
    platforms: "iOS · Android · Web",
    technologies: [
      { name: "Expo" },
      { name: "React Native" },
      { name: "Supabase" },
      { name: "TypeScript" },
    ],
    github: "https://github.com/DMGB06/bus-attendance-qr",
  },
  {
    id: 2,
    slug: "typingpro",
    type: "web",
    images: [
      "/projects/typing-platform/cover.webp",
      "/projects/typing-platform/auth.webp",
    ],
    originalScreenshotSizes: [
      { width: 2560, height: 1280 },
      { width: 2560, height: 1728 },
    ],
    technologies: [
      { name: "Next.js" },
      { name: "NestJS" },
      { name: "Prisma" },
      { name: "TypeScript" },
    ],
    platforms: "Web",
    github: "https://github.com/DMGB06/typing-platform",
    demo: "https://typing-platform-six.vercel.app/",
  },
  {
    id: 3,
    slug: "mesa-de-partes",
    type: "web",
    images: [
      "/projects/mesa-de-partes/solicitud.webp",
      "/projects/mesa-de-partes/bandeja.webp",
      "/projects/mesa-de-partes/expediente.webp",
      "/projects/mesa-de-partes/seguimiento.webp",
      "/projects/mesa-de-partes/administracion.webp",
    ],
    originalScreenshotSizes: [
      { width: 2880, height: 1800 },
      { width: 2880, height: 1800 },
      { width: 2880, height: 1800 },
      { width: 2880, height: 1708 },
      { width: 2880, height: 1800 },
    ],
    technologies: [
      { name: "Next.js" },
      { name: "PostgreSQL" },
      { name: "Supabase" },
      { name: "TypeScript" },
      { name: "Playwright" },
    ],
    platforms: "Web",
    demo: "https://mesadepartes.odrena.dev/request",
  },
  {
    id: 4,
    slug: "portal-incidencias",
    type: "web",
    images: [
      "/projects/portal-incidencias/admin-bandeja-demo.webp",
      "/projects/portal-incidencias/admin-resolver-demo.webp",
      "/projects/portal-incidencias/reporte-evidencia.webp",
      "/projects/portal-incidencias/reporte-categoria.webp",
      "/projects/portal-incidencias/reporte-ubicacion-movil.webp",
    ],
    originalScreenshotSizes: [
      { width: 1200, height: 565 },
      { width: 512, height: 418 },
      { width: 728, height: 712 },
      { width: 728, height: 944 },
      { width: 430, height: 948 },
    ],
    technologies: [
      { name: "Next.js" },
      { name: "Supabase" },
      { name: "PostgreSQL" },
      { name: "TypeScript" },
      { name: "Leaflet" },
    ],
    platforms: "Web",
    demo: "https://www.munisanluiscanete.gob.pe/incidencias",
  },
];

function getProjectItemCopy(locale: Locale, id: number) {
  const { projects } = getDictionary(locale);
  const key = String(id) as ProjectItemKey;
  const copy = projects.items[key];
  if (!copy) {
    throw new Error(`Missing i18n copy for project id ${id} (locale: ${locale})`);
  }
  return copy;
}

function hydrateProject(
  locale: Locale,
  catalogItem: ProjectCatalogItem
): Project {
  const text = getProjectItemCopy(locale, catalogItem.id);
  return {
    ...catalogItem,
    title: text.title,
    shortDescription: text.shortDescription,
    description: text.description,
    motivation: text.motivation,
    overview: text.overview,
    highlights: text.highlights,
    screenshotAlts: "screenshotAlts" in text ? text.screenshotAlts : undefined,
    screenshotNote: "screenshotNote" in text ? text.screenshotNote : undefined,
    decisions: text.decisions,
    chapters: (text.chapters as { title: string; text: string }[]).map(
      (chapter, index) => ({
        ...chapter,
        time: catalogItem.chapterTimes?.[index] ?? 0,
      })
    ),
    learnings: text.learnings,
  };
}

export function getProjects(locale: Locale): Project[] {
  return projectCatalog.map((project) => hydrateProject(locale, project));
}

export function getAllProjectSlugs(): string[] {
  return projectCatalog.map((project) => project.slug);
}

export function getProjectBySlug(
  locale: Locale,
  slug: string
): Project | null {
  const catalogItem = projectCatalog.find((project) => project.slug === slug);
  if (!catalogItem) return null;
  return hydrateProject(locale, catalogItem);
}

/**
 * Neighbor slugs for case study navigation (wraps around).
 * Returns nulls only if the catalog is empty or slug is unknown.
 */
export function getAdjacentProjectSlugs(slug: string): {
  previous: string | null;
  next: string | null;
} {
  const slugs = getAllProjectSlugs();
  if (slugs.length === 0) {
    return { previous: null, next: null };
  }

  const index = slugs.indexOf(slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  const last = slugs.length - 1;
  return {
    previous: slugs[index === 0 ? last : index - 1] ?? null,
    next: slugs[index === last ? 0 : index + 1] ?? null,
  };
}

/** @deprecated Use getProjects(locale) for localized copy */
export const projects: Project[] = getProjects("es");
