import type { Project } from "@/types/project";
import { getImageSize } from "@/lib/image-size";
import { ZoomableImages } from "@/components/ui/ZoomableImages";
import { DetailSection } from "./DetailSection";

type WideImage = { image: string; description?: string };

/** 서비스 화면 구성: 전체 화면을 한 장에 모은 이미지. */
export function ServiceOverviewSection({ project }: { project: Project }) {
  return (
    <WideImageSection
      id="service-overview"
      title="서비스 화면 구성"
      alt={`${project.title} 전체 화면 구성`}
      data={project.serviceOverview}
    />
  );
}

/** 시스템 아키텍처 구조도. */
export function ArchitectureSection({ project }: { project: Project }) {
  return (
    <WideImageSection
      id="architecture"
      title="시스템 아키텍처"
      alt={`${project.title} 시스템 아키텍처 구조도`}
      data={project.architecture}
    />
  );
}

/** 이미지 한 장을 본문 너비로 보여주고 눌러서 크게 보게 한다. 데이터나 이미지가 없으면 그리지 않는다. */
function WideImageSection({ id, title, alt, data }: { id: string; title: string; alt: string; data?: WideImage }) {
  const size = data && getImageSize(data.image);
  if (!data || !size) return null;

  return (
    <DetailSection id={id} title={title}>
      {data.description && <p className="mb-5 text-muted break-keep">{data.description}</p>}
      <ZoomableImages images={[{ src: data.image, alt, ...size }]} sizes="(min-width: 1024px) 740px, 100vw" />
    </DetailSection>
  );
}
