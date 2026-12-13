import { caseTypeOptions, optionLabel, priorityOptions } from "../caseOptions";
import type { CaseJob, CaseRecord } from "../mockData";

type JobRowProps = {
  job: CaseJob;
  active?: boolean;
  tooltipAbove?: boolean;
  onOpen: (jobId: string) => void;
  onRetry: (jobId: string) => void;
  onDiscard: (jobId: string) => void;
};

export function JobRow({ job, active, tooltipAbove, onOpen, onRetry, onDiscard }: JobRowProps) {
  const discardButton = (
    <button className="rowIconButton" type="button" onClick={() => onDiscard(job.id)} aria-label="Discard suggested case">
      ×
    </button>
  );

  if (job.status === "processing") {
    return (
      <div className="caseRow">
        <span
          className={tooltipAbove ? "caseRowMain isDisabled hasTooltip tooltipAbove" : "caseRowMain isDisabled hasTooltip"}
          data-tooltip="Still processing, come back later"
          aria-disabled="true"
          tabIndex={0}
        >
          <span className="rowStatus">
            <span className="spinner" aria-hidden="true" />
          </span>
          <span className="rowText">
            <strong>Processing case…</strong>
            <span className="rowMeta">From {job.source}</span>
          </span>
        </span>
        {discardButton}
      </div>
    );
  }

  if (job.status === "failed") {
    return (
      <div className={active ? "caseRow active" : "caseRow"}>
        <button className="caseRowMain" type="button" onClick={() => onOpen(job.id)}>
          <span className="rowStatus">!</span>
          <span className="rowText">
            <strong>Suggestion not available</strong>
            <span className="rowMeta">Open to fill in manually</span>
          </span>
        </button>
        <button className="secondaryButton smallButton" type="button" onClick={() => onRetry(job.id)}>
          Retry
        </button>
        {discardButton}
      </div>
    );
  }

  return (
    <div className={active ? "caseRow active" : "caseRow"}>
      <button className="caseRowMain" type="button" onClick={() => onOpen(job.id)}>
        <span className="rowStatus isReady">✓</span>
        <span className="rowText">
          <strong>{job.suggestion.title}</strong>
          <span className="rowMeta">From {job.source}</span>
        </span>
      </button>
      {discardButton}
    </div>
  );
}

type CaseRowProps = {
  record: CaseRecord;
  active?: boolean;
  onOpen: (caseId: string) => void;
};

export function CaseRow({ record, active, onOpen }: CaseRowProps) {
  return (
    <div className={active ? "caseRow active" : "caseRow"}>
      <button className="caseRowMain" type="button" onClick={() => onOpen(record.id)}>
        <span className="rowText">
          <strong>{record.title}</strong>
          <span className="rowMeta">
            {optionLabel(caseTypeOptions, record.caseType)} · {optionLabel(priorityOptions, record.priority)}
          </span>
        </span>
      </button>
    </div>
  );
}
