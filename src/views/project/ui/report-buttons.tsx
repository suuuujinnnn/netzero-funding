import { Download } from "lucide-react";

const reports = [
  {
    name: "제로섬 성과 리포트",
    file: "zerosum-impact.pdf",
    title: "제로섬 리포트.pdf",
    description:
      "프로젝트를 주도한 학생 그룹 제로섬이 주요 추진 과정과 펀딩 성과, 재생에너지 전환 결과를 한눈에 확인할 수 있도록 제작한 리포트입니다.",
  },
  {
    name: "제로섬 결과보고서",
    file: "project-zerosum.pdf",
    title: "(프로젝트 제로섬) 넷제로 강의실 전환 프로젝트 보고서.pdf",
    description:
      "프로젝트를 직접 기획하고 운영한 제로섬이 추진 배경부터 전력사용량 산정, 펀딩 운영 및 최종 성과까지 전 과정을 상세히 기록한 보고서입니다.",
  },
  {
    name: "굿뉴스에너지 재생에너지 리포트",
    file: "goodnews-energy.pdf",
    title: "(굿뉴스에너지) 넷제로 강의실 전환 프로젝트 리포트.pdf",
    description:
      "재생에너지 조달을 담당한 협력 기업 굿뉴스에너지가 재생에너지 인증서의 조달·소각 내역과 최종 할당 결과를 증빙하기 위해 발행한 리포트입니다.",
  },
];

export function ReportButtons({
  showDescriptions = false,
}: {
  showDescriptions?: boolean;
}) {
  return (
    <div
      className={
        showDescriptions
          ? "report-buttons report-buttons-detailed"
          : "report-buttons"
      }
    >
      {reports.map(({ name, file, title, description }) => (
        <div key={file}>
          {showDescriptions && (
            <div>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          )}
          <a
            href={`/reports/${file}`}
            download={title}
            aria-label={`${name} PDF 다운로드`}
          >
            <Download size={18} aria-hidden="true" />
            {!showDescriptions && <span>{name}</span>}
            <small>PDF 다운로드</small>
          </a>
        </div>
      ))}
    </div>
  );
}
