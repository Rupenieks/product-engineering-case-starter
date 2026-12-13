import type { ReservationContext } from "../mockData";

type CreateCasePanelProps = {
  open: boolean;
  reservation: ReservationContext;
  onClose: () => void;
};

export function CreateCasePanel({ open, reservation, onClose }: CreateCasePanelProps) {
  if (!open) {
    return null;
  }

  return (
    <aside className="casePanel" aria-label="Create case panel">
      <div className="casePanelHeader">
        <div>
          <p className="eyebrow">Create case</p>
          <h2>Improve this flow</h2>
        </div>
        <button className="iconButton" type="button" onClick={onClose} aria-label="Close create case panel">
          ×
        </button>
      </div>

      <form className="caseForm">
        <label className="field">
          <span className="fieldLabel">Title</span>
          <input type="text" name="title" />
        </label>

        <label className="field">
          <span className="fieldLabel">Description</span>
          <textarea name="description" rows={4} />
        </label>

        <label className="field">
          <span className="fieldLabel">Case type</span>
          <select name="caseType">
            <option value="access">Access</option>
            <option value="maintenance">Maintenance</option>
            <option value="cleaning">Cleaning</option>
            <option value="guest_complaint">Guest complaint</option>
            <option value="payment">Payment</option>
            <option value="other">Other</option>
          </select>
        </label>

        <label className="field">
          <span className="fieldLabel">Priority</span>
          <select name="priority">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </label>
      </form>
    </aside>
  );
}
