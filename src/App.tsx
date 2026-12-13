import { useEffect, useState } from "react";
import { Card } from "./components/Card";
import { CasePanel, type PanelView } from "./components/CasePanel";
import { CasesOverview } from "./components/CasesOverview";
import { DevStateSwitcher } from "./components/DevStateSwitcher";
import { MockPage } from "./components/MockPage";
import { ProcessingWidget } from "./components/ProcessingWidget";
import {
  caseSuggestion,
  reservationContext,
  type CaseJob,
  type CaseRecord,
  type CaseValues,
  type JobStatus,
} from "./mockData";

const MOCK_JOB_DURATION_MS = 5000;
const TOAST_DURATION_MS = 3000;

type Page = "dashboard" | "calendar" | "inbox" | "reservation";

const navItems: { page: Page; icon: string; label: string }[] = [
  { page: "dashboard", icon: "⌂", label: "Dashboard" },
  { page: "calendar", icon: "▣", label: "Calendar" },
  { page: "inbox", icon: "☰", label: "Inbox" },
  { page: "reservation", icon: "▤", label: "Reservation" },
];

let nextId = 0;
const makeId = (prefix: string) => `${prefix}-${++nextId}`;

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="infoRow">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function App() {
  const [page, setPage] = useState<Page>("reservation");
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelClosing, setPanelClosing] = useState(false);
  const [panelView, setPanelView] = useState<PanelView>({ kind: "overview" });
  const [formKey, setFormKey] = useState(0);
  const [jobs, setJobs] = useState<CaseJob[]>([]);
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [mockOutcome, setMockOutcome] = useState<JobStatus>("ready");
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timer = window.setTimeout(() => setToast(null), TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const hasProcessingJobs = jobs.some((job) => job.status === "processing");

  // Mock of the async job: in production the status would come from polling or a websocket.
  useEffect(() => {
    if (!hasProcessingJobs || mockOutcome === "processing") {
      return;
    }

    const interval = window.setInterval(() => {
      const now = Date.now();
      setJobs((current) =>
        current.map((job) =>
          job.status === "processing" && now - job.startedAt >= MOCK_JOB_DURATION_MS
            ? { ...job, status: mockOutcome }
            : job,
        ),
      );
    }, 500);

    return () => window.clearInterval(interval);
  }, [hasProcessingJobs, mockOutcome]);

  const showCasePanel = page === "reservation" && panelOpen;
  const activeJobId = showCasePanel && panelView.kind === "create" ? panelView.jobId : undefined;
  const activeCaseId = showCasePanel && panelView.kind === "case" ? panelView.caseId : undefined;

  function navigatePanel(view: PanelView) {
    setPage("reservation");
    setPanelView(view);
    setFormKey((key) => key + 1);
    setPanelOpen(true);
    setPanelClosing(false);
  }

  function finishClosingPanel() {
    setPanelOpen(false);
    setPanelClosing(false);
  }

  function goToPage(nextPage: Page) {
    if (panelClosing) {
      finishClosingPanel();
    }
    setPage(nextPage);
  }

  function startJob() {
    setJobs((current) => [
      ...current,
      {
        id: makeId("job"),
        source: "latest guest message",
        status: "processing",
        startedAt: Date.now(),
        suggestion: caseSuggestion,
      },
    ]);
  }

  function retryJob(jobId: string) {
    setJobs((current) =>
      current.map((job) => (job.id === jobId ? { ...job, status: "processing", startedAt: Date.now() } : job)),
    );
  }

  function discardJob(jobId: string) {
    setJobs((current) => current.filter((job) => job.id !== jobId));
  }

  function createCase(values: CaseValues, jobId?: string) {
    const record = { id: makeId("case"), ...values };
    setCases((current) => [...current, record]);
    if (jobId) {
      discardJob(jobId);
    }
    navigatePanel({ kind: "case", caseId: record.id });
    setToast({ id: Date.now(), message: `Case created: ${record.title}` });
  }

  const openJob = (jobId: string) => navigatePanel({ kind: "create", jobId });
  const openCase = (caseId: string) => navigatePanel({ kind: "case", caseId });

  return (
    <div className={showCasePanel ? "appShell panelOpen" : "appShell"}>
      <aside className="leftRail" aria-label="Main navigation">
        <div className="brandMark">A</div>
        <nav>
          <span>＋</span>
          {navItems.map((item) => (
            <button
              key={item.page}
              type="button"
              className={item.page === page ? "navItem activeNav" : "navItem"}
              aria-label={item.label}
              aria-current={item.page === page ? "page" : undefined}
              title={item.label}
              onClick={() => goToPage(item.page)}
            >
              {item.icon}
            </button>
          ))}
        </nav>
        <div className="avatar">MI</div>
      </aside>

      {page === "dashboard" && <MockPage title="Dashboard" description="Overview of today's operations" />}
      {page === "calendar" && <MockPage title="Calendar" description="Upcoming arrivals and departures" />}
      {page === "inbox" && <MockPage title="Inbox" description="Guest conversations across all reservations" />}

      {page === "reservation" && (
        <main className="page">
          <header className="topBar">
            <div>
              <p className="breadcrumb">Reservations / {reservationContext.reservationId}</p>
              <div className="titleRow">
                <h1>{reservationContext.guestName}</h1>
                <span className="pill success">Direct</span>
                <span className="pill danger">Access issue</span>
              </div>
              <p className="metaLine">
                {reservationContext.unitSku} · {reservationContext.stayDates} · {reservationContext.nights} nights
              </p>
            </div>
            <div className="topActions">
              <button className="primaryButton" type="button" onClick={() => navigatePanel({ kind: "create" })}>
                ＋ Add case
              </button>
              <button className="secondaryButton" type="button">Unit</button>
              <button className="secondaryButton" type="button">Booking</button>
            </div>
          </header>

          <div className="contentGrid">
            <div className="mainColumn">
              <Card title="Reservation info">
                <InfoRow label="Reservation ID" value={reservationContext.reservationId} />
                <InfoRow label="ETA" value={reservationContext.eta} />
                <InfoRow label="ETD" value={reservationContext.etd} />
                <InfoRow label="Unit SKU" value={reservationContext.unitSku} />
                <InfoRow label="Listing" value={reservationContext.listingName} />
              </Card>

              <Card
                title="Latest guest message"
                action={
                  <button className="primaryButton" type="button" onClick={startJob}>
                    ＋ Add case based on last message
                  </button>
                }
              >
                <div className="messageBubble">
                  <div className="messageHeader">
                    <strong>{reservationContext.guestName}</strong>
                    <span>Just now</span>
                  </div>
                  <p>{reservationContext.latestGuestMessage}</p>
                </div>
              </Card>

              <Card title="Access context">
                <InfoRow label="Access method" value={reservationContext.accessMethod} />
                <InfoRow
                  label="Backup access"
                  value={reservationContext.backupAccessAvailable ? "Available" : "Not available"}
                />
                <InfoRow label="Smart lock battery" value={`${reservationContext.smartLockBatteryPercent}%`} />
                <InfoRow label="Recent messages" value={`${reservationContext.recentMessageCount} in 8 minutes`} />
                <div className="attentionNote">{reservationContext.similarIssueNote}</div>
              </Card>
            </div>

            <div className="sideColumn">
              <Card title="Guest">
                <InfoRow label="Email" value={reservationContext.guestEmail} />
                <InfoRow label="Phone" value={reservationContext.guestPhone} />
                <InfoRow label="Address" value={reservationContext.listingAddress} />
              </Card>

              <Card title="Payment" action={<span className="pill success">{reservationContext.paymentStatus}</span>}>
                <InfoRow label="Accommodation" value="€197,00" />
                <InfoRow label="Cleaning fee" value="€20,00" />
                <InfoRow label="Total" value="€217,00" />
              </Card>

              <Card
                title="Cases"
                action={
                  <button
                    className="secondaryButton smallButton iconLabelButton"
                    type="button"
                    onClick={() => navigatePanel({ kind: "overview" })}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M15 3v18" />
                    </svg>
                    See more
                  </button>
                }
              >
                <CasesOverview
                  jobs={jobs}
                  cases={cases}
                  activeJobId={activeJobId}
                  activeCaseId={activeCaseId}
                  onOpenJob={openJob}
                  onRetryJob={retryJob}
                  onDiscardJob={discardJob}
                  onOpenCase={openCase}
                />
              </Card>
            </div>
          </div>
        </main>
      )}

      {showCasePanel && (
        <CasePanel
          view={panelView}
          formKey={formKey}
          reservation={reservationContext}
          jobs={jobs}
          cases={cases}
          onNavigate={navigatePanel}
          onCreate={createCase}
          onRetryJob={retryJob}
          onDiscardJob={discardJob}
          closing={panelClosing}
          onClose={() => setPanelClosing(true)}
          onClosed={finishClosingPanel}
        />
      )}

      <ProcessingWidget
        jobs={jobs}
        guestName={reservationContext.guestName}
        onOpenJob={openJob}
        onRetryJob={retryJob}
        onDiscardJob={discardJob}
      />

      <div className="toastRegion" role="status" aria-live="polite">
        {toast && (
          <div key={toast.id} className="toast">
            <span className="toastIcon" aria-hidden="true">
              ✓
            </span>
            {toast.message}
          </div>
        )}
      </div>

      <DevStateSwitcher outcome={mockOutcome} onChange={setMockOutcome} />
    </div>
  );
}
