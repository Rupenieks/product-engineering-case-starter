import type { CaseJob, CaseRecord } from "../mockData";
import { CaseRow, JobRow } from "./CaseRows";

type CasesOverviewProps = {
  jobs: CaseJob[];
  cases: CaseRecord[];
  activeJobId?: string;
  activeCaseId?: string;
  onOpenJob: (jobId: string) => void;
  onRetryJob: (jobId: string) => void;
  onDiscardJob: (jobId: string) => void;
  onOpenCase: (caseId: string) => void;
};

export function CasesOverview({
  jobs,
  cases,
  activeJobId,
  activeCaseId,
  onOpenJob,
  onRetryJob,
  onDiscardJob,
  onOpenCase,
}: CasesOverviewProps) {
  const readyJobs = jobs.filter((job) => job.status === "ready");
  const processingJobs = jobs.filter((job) => job.status !== "ready");

  const renderJobs = (list: CaseJob[]) => (
    <div className="caseRows">
      {list.map((job) => (
        <JobRow
          key={job.id}
          job={job}
          active={job.id === activeJobId}
          onOpen={onOpenJob}
          onRetry={onRetryJob}
          onDiscard={onDiscardJob}
        />
      ))}
    </div>
  );

  return (
    <div className="casesOverview">
      <section className="casesSection">
        <h3 className="casesSectionTitle">Open</h3>
        {cases.length > 0 ? (
          <div className="caseRows">
            {cases.map((record) => (
              <CaseRow key={record.id} record={record} active={record.id === activeCaseId} onOpen={onOpenCase} />
            ))}
          </div>
        ) : (
          <p className="emptyState">No open cases for this reservation.</p>
        )}
      </section>

      {readyJobs.length > 0 && (
        <section className="casesSection">
          <h3 className="casesSectionTitle">Ready for review</h3>
          {renderJobs(readyJobs)}
        </section>
      )}

      {processingJobs.length > 0 && (
        <section className="casesSection">
          <h3 className="casesSectionTitle">Processing</h3>
          {renderJobs(processingJobs)}
        </section>
      )}
    </div>
  );
}
