"use client";

import { useState } from "react";
import type { Project } from "@/types/project";
import { CategoryFilter, type CategoryOption } from "./CategoryFilter";
import { ProjectCard } from "./ProjectCard";

const ALL = "all";

interface ProjectGridProps {
  projects: Project[];
  categories: { category: string; count: number }[];
}

export function ProjectGrid({ projects, categories }: ProjectGridProps) {
  const [selected, setSelected] = useState(ALL);

  const options: CategoryOption[] = [
    { value: ALL, label: "All", count: projects.length },
    ...categories.map(({ category, count }) => ({ value: category, label: category, count })),
  ];

  const visible =
    selected === ALL
      ? projects
      : projects.filter(
          (project) =>
            project.category === selected ||
            project.additionalCategories?.includes(selected as Project["category"]),
        );

  return (
    <div className="flex flex-col gap-10">
      <CategoryFilter options={options} selected={selected} onChange={setSelected} />

      <p className="sr-only" aria-live="polite">
        프로젝트 {visible.length}개 표시 중
      </p>

      {visible.length > 0 ? (
        <ul className="grid gap-x-10 gap-y-14 pt-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={project.id}>
              {/* 필터와 무관하게 같은 프로젝트는 같은 기울기·톤을 갖도록 전체 목록 기준 위치를 쓴다 */}
              <ProjectCard project={project} index={projects.indexOf(project)} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border-2 border-dashed border-line px-6 py-16 text-center text-muted">
          이 카테고리에 등록된 프로젝트가 아직 없습니다.
        </p>
      )}
    </div>
  );
}
