import type { CaseJob, CaseRecord, CaseValues, ReservationContext } from "../mockData";
import { CaseDetails } from "./CaseDetails";
import { CaseForm } from "./CaseForm";
import { CasesOverview } from "./CasesOverview";

export type PanelView = { kind: "overview" } | { kind: "create"; jobId?: string } | { kind: "case"; caseId: string };

type CasePanelProps = {
  view: PanelView;
  formKey: number;
  reservation: ReservationContext;
  jobs: CaseJob[];
  cases: CaseRecord[];
  onNavigate: (view: PanelView) => void;
  onCreate: (values: CaseValues, jobId?: string) => void;
  onRetryJob: (jobId: string) => void;
  onDiscardJob: (jobId: string) => void;
  closing: boolean;
  onClose: () => void;
  onClosed: () => void;
};

const emptyValues = { title: "", description: "", caseType: "", priority: "" };

export function CasePanel({
  view,
  formKey,
  reservation,
  jobs,
  cases,
  onNavigate,
  onCreate,
  onRetryJob,
  onDiscardJob,
  closing,
  onClose,
  onClosed,
}: CasePanelProps) {
  const job = view.kind === "create" && view.jobId ? jobs.find((item) => item.id === view.jobId) : undefined;
  const record = view.kind === "case" ? cases.find((item) => item.id === view.caseId) : undefined;

  let crumb: string | undefined;
  if (view.kind === "create") {
    crumb = job?.status === "ready" ? job.suggestion.title : job ? "Case from guest message" : "Create new case";
  } else if (view.kind === "case") {
    crumb = record?.title;
  }

  function renderContent() {
    if (view.kind === "case") {
      return record ? <CaseDetails record={record} /> : <p className="emptyState">This case no longer exists.</p>;
    }

    if (view.kind === "create") {
      const initialValues =
        job?.status === "ready"
          ? job.suggestion
          : job?.status === "failed"
            ? { ...emptyValues, description: reservation.latestGuestMessage }
            : emptyValues;

      return (
        <CaseForm
          key={formKey}
          initialValues={initialValues}
          suggestedActions={job?.status === "ready" ? job.suggestion.actions : []}
          onCreate={(values) => onCreate(values, job?.id)}
        />
      );
    }

    return (
      <div className="panelOverview">
        <button className="primaryButton" type="button" onClick={() => onNavigate({ kind: "create" })}>
          ＋ Add new
        </button>
        <CasesOverview
          jobs={jobs}
          cases={cases}
          onOpenJob={(jobId) => onNavigate({ kind: "create", jobId })}
          onRetryJob={onRetryJob}
          onDiscardJob={onDiscardJob}
          onOpenCase={(caseId) => onNavigate({ kind: "case", caseId })}
        />
      </div>
    );
  }

  return (
    <aside
      className={closing ? "casePanel isClosing" : "casePanel"}
      aria-label="Cases panel"
      onAnimationEnd={(event) => {
        if (closing && event.target === event.currentTarget) {
          onClosed();
        }
      }}
    >
      <div className="casePanelHeader">
        <nav className="panelBreadcrumbs" aria-label="Breadcrumb">
          {crumb ? (
            <>
              <button className="crumbLink" type="button" onClick={() => onNavigate({ kind: "overview" })}>
                Cases
              </button>
              <span aria-hidden="true">/</span>
              <span className="crumbCurrent" aria-current="page">
                {crumb}
              </span>
            </>
          ) : (
            <span className="crumbCurrent" aria-current="page">
              Cases
            </span>
          )}
        </nav>
        <button className="iconButton" type="button" onClick={onClose} aria-label="Close cases panel">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      {renderContent()}
    </aside>
  );
}
