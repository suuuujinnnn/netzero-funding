import { ReportButtons } from "./report-buttons";
import { projectTabHref } from "../project-tabs";
import "./outcome.css";

const credits = [
  ["박지은", "프로젝트 기획 및 전체 총괄"],
  ["송배강", "프로젝트 부총괄 및 전력사용량 측정"],
  ["김주은", "홍보 콘텐츠 제작 총괄"],
  ["박수진", "펀딩 웹페이지 개발 및 구축"],
  ["장현진", "펀딩 운영 총괄 및 홍보 지원"],
  ["허단아", "홍보 콘텐츠 디자인 및 제작"],
  ["구현민", "펀딩 운영 및 실무 지원"],
  ["이유정", "전력사용량 측정"],
  ["지민솔", "프로젝트 초기 기획 지원"],
  ["굿뉴스에너지", "재생에너지 조달 및 REC 소각 지원"],
  ["국민대기후변화대응사업단", "홍보물 인쇄 및 홍보 지원"],
];

export function OutcomePanel() {
  return (
    <>
      <div className="panel-heading">
        <span className="eyebrow">06 / PROJECT OUTCOME</span>
        <h1>프로젝트 달성 및 결과보고</h1>
        <p>
          여러분의 참여로 북악관 801호의 넷제로 강의실 전환을 성공적으로
          마쳤습니다.
        </p>
      </div>
      <div className="outcome">
        <section>
          <h2>결과 요약</h2>
          <dl className="outcome-metrics">
            <div>
              <dt>총 모금액</dt>
              <dd>500,000원</dd>
              <small>목표 대비 100% 달성</small>
            </div>
            <div>
              <dt>총 참여 인원</dt>
              <dd>80명</dd>
              <a href={projectTabHref("history")}>명예의 전당 보기 ↗</a>
            </div>
            <div>
              <dt>구매한 REC 수량</dt>
              <dd>5 REC</dd>
            </div>
            <div>
              <dt>탄소 감축 효과</dt>
              <dd>2,085 kgCO₂eq</dd>
            </div>
          </dl>
          <p>발전소명 · 햇빛바람안동 1호</p>
          <p>인증서 번호 · 확인 예정</p>
        </section>
        <section>
          <h2>결과보고서 다운로드</h2>
          <ReportButtons />
        </section>
        <section>
          <h2>프로젝트 기획 및 운영</h2>
          <dl className="outcome-credits">
            {credits.map(([name, role]) => (
              <div key={name}>
                <dt>
                  {name === "국민대기후변화대응사업단" ? (
                    <>
                      국민대
                      <wbr />
                      <span className="credits-department">
                        기후변화대응사업단
                      </span>
                    </>
                  ) : (
                    name
                  )}
                </dt>
                <dd>{role}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
