import { Download } from "lucide-react";

const reports = [
  {
    name: "제로섬",
    file: "project-zerosum.pdf",
    title: "(프로젝트 제로섬) 넷제로 강의실 전환 프로젝트 보고서.pdf",
  },
  {
    name: "굿뉴스",
    file: "goodnews-energy.pdf",
    title: "(굿뉴스에너지) 넷제로 강의실 전환 프로젝트 리포트.pdf",
  },
];

export function ReportButtons() {
  return (
    <div className="report-buttons">
      {reports.map(({ name, file, title }) => (
        <a key={file} href={`/reports/${file}`} download={title}>
          <Download size={18} aria-hidden="true" />
          {name} 보고서 <small>PDF 다운로드</small>
        </a>
      ))}
    </div>
  );
}
