import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { PolaroidPhoto } from "@/components/ui/PolaroidPhoto";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.name}의 경력, 학력, 기술, 수상 내역과 활동.`,
};

export default function AboutPage() {
  // 사진 파일을 넣기 전에는 오른쪽 사진 없이 글만 보여준다
  const hasPhoto = existsSync(path.join(process.cwd(), "public", profile.photo.src));

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <header className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
            <p className="text-small font-medium text-cobalt">{profile.role}</p>
            <h1 className="mt-3 text-display leading-tight font-semibold tracking-[-0.035em] sm:text-hero">
              {profile.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lead leading-relaxed text-muted break-keep">
              {profile.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-small font-medium text-white transition-[transform,background-color] duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:bg-cobalt"
              >
                프로젝트 보기
              </Link>
              {site.github && (
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-small font-medium text-ink ring-1 ring-line transition-colors hover:text-cobalt hover:ring-cobalt"
                >
                  GitHub
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                  <span className="sr-only">(새 탭에서 열림)</span>
                </a>
              )}
            </div>
        </div>
        {hasPhoto && (
          <div className="lg:col-span-4">
            <PolaroidPhoto src={profile.photo.src} alt={`${profile.name} 캐릭터 일러스트`} caption={profile.photo.caption} />
          </div>
        )}
      </header>


      <AboutSection title="Experience">
        {profile.experience.map((job) => (
          <Entry key={job.organization} period={job.period} title={job.organization} detail={job.position}>
            <Bullets items={job.items} />
          </Entry>
        ))}
      </AboutSection>

      <AboutSection title="Education">
        {profile.education.map((school) => (
          <Entry key={school.school} period={school.period} title={school.school} detail={school.detail} />
        ))}
      </AboutSection>

      <AboutSection title="Skills">
        <div className="flex flex-col gap-6">
          {profile.skills.map((group) => (
            <div key={group.group} className="grid gap-3 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <p className="pt-1 text-small text-muted">{group.group}</p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} className="rounded-lg bg-surface px-3 py-1.5 font-medium ring-1 ring-line">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </AboutSection>

      <AboutSection title="Awards">
        <YearList items={profile.awards} />
      </AboutSection>

      <AboutSection title="Certifications">
        <YearList items={profile.certifications} />
      </AboutSection>

      <AboutSection title="Activities">
        {profile.activities.map((activity) => (
          <Entry key={activity.name} period={activity.period} title={activity.name}>
            <Bullets items={activity.items} />
          </Entry>
        ))}
      </AboutSection>

      <AboutSection title="SW Education Volunteer">
        {profile.volunteer.map((item) => (
          <Entry key={`${item.period}-${item.name}`} period={item.period} title={item.name} detail={item.detail} />
        ))}
      </AboutSection>
    </div>
  );
}

/** 왼쪽에 섹션 제목, 오른쪽에 내용을 두는 이력서형 섹션 */
function AboutSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-12">
      <h2 className="text-title font-semibold tracking-tight lg:col-span-3">{title}</h2>
      <div className="flex flex-col gap-8 lg:col-span-9">{children}</div>
    </section>
  );
}

function Entry({
  period,
  title,
  detail,
  children,
}: {
  period: string;
  title: string;
  detail?: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-x-6 gap-y-1 break-keep sm:grid-cols-[9rem_1fr]">
      <p className="text-small text-cobalt tabular-nums sm:pt-0.5">{period}</p>
      <div>
        <p className="font-semibold tracking-tight">{title}</p>
        {detail && <p className="mt-0.5 text-muted">{detail}</p>}
        {children}
      </div>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-1.5">
      {items.map((item) => (
        <li key={item} className="relative pl-4 leading-7 text-ink/80">
          <span aria-hidden className="absolute top-[0.8em] left-0 size-1.5 rounded-full bg-line" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function YearList({ items }: { items: { year: string; name: string }[] }) {
  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        <li
          key={item.name}
          className="grid gap-x-6 gap-y-1 border-b border-line py-3 break-keep first:pt-0 last:border-b-0 sm:grid-cols-[9rem_1fr]"
        >
          <span className="text-small text-cobalt tabular-nums sm:pt-0.5">{item.year}</span>
          <span>{item.name}</span>
        </li>
      ))}
    </ul>
  );
}

