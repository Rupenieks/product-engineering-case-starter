import { caseTypeOptions, optionLabel, priorityOptions } from "../caseOptions";
import type { CaseRecord } from "../mockData";

export function CaseDetails({ record }: { record: CaseRecord }) {
  return (
    <div className="caseDetails">
      <div className="caseDetailsHeader">
        <h2>{record.title}</h2>
        <span className="pill success">Open</span>
      </div>

      <dl className="caseDetailsList">
        <div>
          <dt>Case type</dt>
          <dd>{optionLabel(caseTypeOptions, record.caseType)}</dd>
        </div>
        <div>
          <dt>Priority</dt>
          <dd>{optionLabel(priorityOptions, record.priority)}</dd>
        </div>
        <div>
          <dt>Description</dt>
          <dd>{record.description}</dd>
        </div>
        {record.actions.length > 0 && (
          <div>
            <dt>Actions</dt>
            <dd>
              <ul>
                {record.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
