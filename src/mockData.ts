export type ReservationContext = {
  reservationId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  stayDates: string;
  nights: number;
  unitSku: string;
  listingName: string;
  listingAddress: string;
  eta: string;
  etd: string;
  paymentStatus: "Paid" | "Unpaid" | "Partial";
  accessMethod: string;
  backupAccessAvailable: boolean;
  smartLockBatteryPercent: number;
  latestGuestMessage: string;
  recentMessageCount: number;
  similarIssueNote: string;
};

export const reservationContext: ReservationContext = {
  reservationId: "rsv-demo-1729",
  guestName: "Sarah Keller",
  guestEmail: "sarah.keller@example.invalid",
  guestPhone: "+49 155 0100 1729",
  stayDates: "Today to 31.05.2026",
  nights: 2,
  unitSku: "unt-demo-berlin-042",
  listingName: "Rigaer Str. 12",
  listingAddress: "Rigaer Str. 12, Berlin",
  eta: "15:00",
  etd: "10:00",
  paymentStatus: "Paid",
  accessMethod: "Smart lock plus backup keybox",
  backupAccessAvailable: true,
  smartLockBatteryPercent: 18,
  latestGuestMessage: "The door code does not work and I am standing outside.",
  recentMessageCount: 4,
  similarIssueNote: "A similar access issue was reported for this listing 3 days ago.",
};

export type JobStatus = "processing" | "ready" | "failed";

export type SuggestedAction = {
  id: string;
  label: string;
};

export type CaseSuggestion = {
  title: string;
  description: string;
  caseType: string;
  priority: string;
  actions: SuggestedAction[];
};

export const caseSuggestion: CaseSuggestion = {
  title: "Guest locked out: door code not working",
  description:
    "Sarah Keller reports the door code isn't working and she is waiting outside the property. The smart lock battery is at 18%, which is the likely cause. A backup keybox is available. A similar access issue was reported for this listing 3 days ago.",
  caseType: "access",
  priority: "urgent",
  actions: [
    { id: "email-keybox-codes", label: "Email keybox access codes to guest" },
    { id: "order-smart-lock-repair", label: "Order smart lock repair" },
  ],
};

export type CaseJob = {
  id: string;
  source: string;
  status: JobStatus;
  startedAt: number;
  suggestion: CaseSuggestion;
};

export type CaseValues = {
  title: string;
  description: string;
  caseType: string;
  priority: string;
  actions: string[];
};

export type CaseRecord = CaseValues & {
  id: string;
};

export const recommendedActions: SuggestedAction[] = caseSuggestion.actions;
