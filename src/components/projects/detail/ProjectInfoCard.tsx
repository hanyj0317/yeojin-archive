import type { ReactNode } from "react";
import type { Project } from "@/types/project";
import { TechStackList } from "@/components/ui/TechStackBadge";

/**
 * 프로젝트 정보를 줄 쳐진 인덱스 카드에 적는다. 값이 있는 항목만 표시한다.
 */
export function ProjectInfoCard({ project }: { project: Project }) {
  const rows: { label: string; value: ReactNode }[] = [];

  if (project.period) rows.push({ label: "개발 기간", value: project.period });
  if (project.team) rows.push({ label: "팀 구성", value: <TeamValue team={project.team} /> });
  if (project.role.length > 0) {
    rows.push({
      label: "담당 역할",
      value: (
        <ul>
          {project.role.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      ),
    });
  }
  // 비고는 항상 마지막 줄
  if (project.remarks && project.remarks.length > 0) {
    rows.push({
      label: "비고",
      value: (
        <ul className="text-muted">
          {project.remarks.map((remark) => (
            <li key={remark}>{remark}</li>
          ))}
        </ul>
      ),
    });
  }

  return (
    <aside
      aria-labelledby="project-info-title"
      className="relative rounded-xl bg-surface p-5 lg:-rotate-[0.6deg] shadow-[0_1px_0_rgb(14_26_51/0.04),0_10px_24px_-14px_rgb(20_54_158/0.35)] ring-1 ring-line/70"
    >
      <span
        aria-hidden
        className="absolute -top-3 right-8 h-6 w-16 rotate-[4deg] rounded-[2px] bg-tape/90 shadow-[0_1px_2px_rgb(14_26_51/0.08)]"
      />
      <h2 id="project-info-title" className="border-b-2 border-cobalt/30 pb-2 text-lead font-semibold tracking-tight">
        프로젝트 정보
      </h2>

      {/* 노트 줄: 28px마다 연한 파란 선. 마지막 선이 영역 끝에 걸려 잘리지 않도록 아래에 여유(pb-1)를 둔다. 아이폰 사파리는 기울어진 요소의 배경 선을 수평으로 맞춰 그려 제목 선과 어긋나므로, 카드 기울기는 데스크톱(lg)에서만 준다. */}
      <dl className="bg-[linear-gradient(to_bottom,transparent_26px,rgb(30_75_210/0.14)_26px,rgb(30_75_210/0.14)_27px,transparent_27px)] bg-[size:100%_28px] pb-1 text-small leading-7">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-3">
            <dt className="text-muted">{row.label}</dt>
            <dd className="break-keep">{row.value}</dd>
          </div>
        ))}
      </dl>

      {project.techStack.length > 0 && (
        <div className="mt-5">
          <h3 className="mb-2 text-small text-muted">기술 스택</h3>
          <TechStackList items={project.techStack} />
        </div>
      )}
    </aside>
  );
}

/**
 * 팀 구성: 첫 줄에 인원 수, 아래로 파트별 인원, 그 아래 추가 설명.
 * 모든 줄이 28px(leading-7)이라 카드의 노트 줄과 맞는다.
 */
function TeamValue({ team }: { team: NonNullable<Project["team"]> }) {
  return (
    <div>
      <p className="font-medium">{team.size === 1 ? "개인 프로젝트" : `${team.size}명`}</p>
      {team.members && team.members.length > 0 && (
        <ul aria-label="파트별 인원">
          {team.members.map((member) => (
            <li key={member.part} className="flex justify-between gap-3">
              <span>{member.part}</span>
              <span className="text-muted tabular-nums">{member.count}명</span>
            </li>
          ))}
        </ul>
      )}
      {team.notes && team.notes.length > 0 && (
        <ul className="text-muted">
          {team.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
