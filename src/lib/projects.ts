import { projects, smallProjects } from "@/data/projects";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/types/project";

export function getAllProjects() {
  return projects;
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** 데이터 순서 기준 이전·다음 프로젝트. 끝에서는 null. */
export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

/** "2025.03" → 2025 * 12 + 2. 형식이 다르면 null. */
function toMonthIndex(value: string) {
  const [year, month] = value.split(".").map(Number);
  if (!year || !month) return null;
  return year * 12 + (month - 1);
}

export interface TimelineItem {
  id: string;
  title: string;
  period: string;
  category: string;
  /** 상세 페이지 주소. 작은 프로젝트는 상세 페이지가 없어 비어 있다. */
  href?: string;
  small: boolean;
}

export interface TimelineYear {
  year: number;
  items: TimelineItem[];
}

/**
 * 프로젝트와 작은 프로젝트의 개발 기간(period)으로 타임라인을 만든다.
 * 시작 연도별로 묶고, 최근에 시작한 항목이 위에 온다. 기간을 읽을 수 없는 항목은 뺀다.
 */
export function getProjectTimeline(): TimelineYear[] {
  const items: TimelineItem[] = [
    ...projects.map((project) => ({
      id: project.id,
      title: project.title,
      period: project.period,
      category: project.category,
      href: `/projects/${project.slug}`,
      small: false,
    })),
    ...smallProjects.map((project) => ({
      id: project.id,
      title: project.title,
      period: project.period,
      category: project.category,
      small: true,
    })),
  ];

  const parsed = items.flatMap((item) => {
    const months = (item.period.match(/\d{4}\.\d{1,2}/g) ?? []).map(toMonthIndex);
    const start = months[0];
    const end = months.at(-1);
    if (start == null || end == null) return [];
    return [{ item, start, end }];
  });

  const years: TimelineYear[] = [];
  for (const { item, start } of parsed.sort((a, b) => b.start - a.start || b.end - a.end)) {
    const year = Math.floor(start / 12);
    const group = years.at(-1)?.year === year ? years.at(-1) : undefined;
    if (group) group.items.push(item);
    else years.push({ year, items: [item] });
  }
  return years;
}

export function getCategoryCounts(): { category: ProjectCategory; count: number }[] {
  return PROJECT_CATEGORIES.map((category) => ({
    category,
    count: projects.filter(
      (project) =>
        project.category === category || project.additionalCategories?.includes(category),
    ).length,
  }));
}
