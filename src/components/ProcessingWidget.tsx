import { useState } from "react";
import type { CaseJob } from "../mockData";
import { JobRow } from "./CaseRows";

type ProcessingWidgetProps = {
  jobs: CaseJob[];
  guestName: string;
  onOpenJob: (jobId: string) => void;
  onRetryJob: (jobId: string) => void;
  onDiscardJob: (jobId: string) => void;
};

export function ProcessingWidget({ jobs, guestName, onOpenJob, onRetryJob, onDiscardJob }: ProcessingWidgetProps) {
  const [expanded, setExpanded] = useState(false);

  if (jobs.length === 0) {
    return null;
  }

  const processingCount = jobs.filter((job) => job.status === "processing").length;
  const readyCount = jobs.filter((job) => job.status === "ready").length;
  const summary = [
    processingCount > 0 && `${processingCount} processing`,
    readyCount > 0 && `${readyCount} ready`,
    processingCount === 0 && readyCount === 0 && `${jobs.length} need attention`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="processingWidget">
      {expanded && (
        <div className="processingWidgetList" id="processing-widget-list">
          <p className="processingWidgetTitle">Cases in progress · {guestName}</p>
          {jobs.map((job) => (
            <JobRow
              key={job.id}
              job={job}
              tooltipAbove
              onOpen={(jobId) => {
                setExpanded(false);
                onOpenJob(jobId);
              }}
              onRetry={onRetryJob}
              onDiscard={onDiscardJob}
            />
          ))}
        </div>
      )}

      <button
        className="processingWidgetToggle"
        type="button"
        aria-expanded={expanded}
        aria-controls="processing-widget-list"
        onClick={() => setExpanded((value) => !value)}
      >
        {processingCount > 0 ? (
          <span className="spinner" aria-hidden="true" />
        ) : (
          <span className="widgetDot" aria-hidden="true" />
        )}
        <span>Cases · {summary}</span>
      </button>
    </div>
  );
}
