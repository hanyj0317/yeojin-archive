import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchitectureSection, ServiceOverviewSection } from "@/components/projects/detail/ArchitectureSection";
import { DetailSection } from "@/components/projects/detail/DetailSection";
import { FieldValidationSection } from "@/components/projects/detail/FieldValidationSection";
import { ResearchSection } from "@/components/projects/detail/ResearchSection";
import { ContributionSection, FeatureSection } from "@/components/projects/detail/FeatureSection";
import { ProjectHeader } from "@/components/projects/detail/ProjectHeader";
import { ProjectInfoCard } from "@/components/projects/detail/ProjectInfoCard";
import { ProjectPager } from "@/components/projects/detail/ProjectPager";
import { ProjectToc, type TocItem } from "@/components/projects/detail/ProjectToc";
import { ScreenshotGallery, type GalleryGroup } from "@/components/projects/detail/ScreenshotGallery";
import { getImageSize } from "@/lib/image-size";
import { TroubleshootingSection } from "@/components/projects/detail/TroubleshootingSection";
import { getAdjacentProjects, getAllProjects, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const image = project.overview ?? project.thumbnail;

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      ...(image && { images: [{ url: image }] }),
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug);
  // 빌드 시 이미지 크기를 읽어 원래 비율대로 보여준다. 크기를 못 읽은 파일은 제외한다.
  const galleryGroups: GalleryGroup[] = project.screenshots.map((group) => ({
    category: group.category,
    description: group.description,
    images: group.images.flatMap((item) => {
      const { src, caption } = typeof item === "string" ? { src: item, caption: undefined } : item;
      const size = getImageSize(src);
      return size ? [{ src, caption, ...size }] : [];
    }),
  }));
  const hasScreenshots = galleryGroups.some((group) => group.images.length > 0);

  // 목차: 페이지에 실제로 그려지는 섹션만, 화면에 나오는 순서대로
  const tocItems: TocItem[] = [
    project.features.length > 0 && { id: "features", label: "주요 기능" },
    project.serviceOverview && getImageSize(project.serviceOverview.image) && { id: "service-overview", label: "서비스 화면 구성" },
    project.architecture && getImageSize(project.architecture.image) && { id: "architecture", label: "시스템 아키텍처" },
    (project.fieldValidation?.length ?? 0) > 0 && { id: "field-validation", label: "현장 검증" },
    (project.contributions?.length ?? 0) > 0 && { id: "contributions", label: "구현 내용" },
    hasScreenshots && { id: "screenshots", label: "스크린샷" },
    project.research && { id: "research", label: "연구" },
    (project.troubleshooting?.length ?? 0) > 0 && { id: "troubleshooting", label: "트러블슈팅" },
  ].filter((item): item is TocItem => Boolean(item));

  return (
    <article className="mx-auto max-w-6xl px-5 sm:px-8">
      <ProjectHeader project={project} />

      <div className="grid gap-12 border-t border-line py-14 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <ProjectInfoCard project={project} />
            <ProjectToc items={tocItems} />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-16 lg:col-span-8">
          <FeatureSection project={project} />
          <ServiceOverviewSection project={project} />
          <ArchitectureSection project={project} />
          <FieldValidationSection project={project} />
          <ContributionSection project={project} />

          {hasScreenshots && (
            <DetailSection id="screenshots" title="스크린샷">
              {project.screenshotsNote && (
                <p className="-mt-3 mb-6 text-small text-muted break-keep">{project.screenshotsNote}</p>
              )}
              <ScreenshotGallery title={project.title} groups={galleryGroups} />
            </DetailSection>
          )}

          <ResearchSection project={project} />
          <TroubleshootingSection project={project} />
        </div>
      </div>

      <ProjectPager previous={previous} next={next} />
    </article>
  );
}
