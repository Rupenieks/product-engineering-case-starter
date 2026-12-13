import { useEffect, useRef, useState, type FormEvent } from "react";
import { caseTypeOptions, priorityOptions } from "../caseOptions";
import { recommendedActions, type CaseValues, type SuggestedAction } from "../mockData";

const MOCK_GENERATE_DURATION_MS = 2000;
const GENERATE_HINT = "Fill in the title, description, case type and priority first, so the recommendations have context.";

type CaseFormProps = {
  initialValues: Omit<CaseValues, "actions">;
  suggestedActions: SuggestedAction[];
  onCreate: (values: CaseValues) => void;
};

export function CaseForm({ initialValues, suggestedActions, onCreate }: CaseFormProps) {
  const [title, setTitle] = useState(initialValues.title);
  const [description, setDescription] = useState(initialValues.description);
  const [caseType, setCaseType] = useState(initialValues.caseType);
  const [priority, setPriority] = useState(initialValues.priority);
  const [actions, setActions] = useState(suggestedActions);
  const [selectedActions, setSelectedActions] = useState(suggestedActions.map((action) => action.id));
  const [generating, setGenerating] = useState(false);
  const generateTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(generateTimer.current), []);

  const canCreate = title.trim() !== "" && description.trim() !== "" && caseType !== "" && priority !== "";

  // Mock of generating recommended actions from the entered case details.
  function generateActions() {
    setGenerating(true);
    generateTimer.current = window.setTimeout(() => {
      setActions(recommendedActions);
      setSelectedActions(recommendedActions.map((action) => action.id));
      setGenerating(false);
    }, MOCK_GENERATE_DURATION_MS);
  }

  function toggleAction(id: string, checked: boolean) {
    setSelectedActions((current) => (checked ? [...current, id] : current.filter((actionId) => actionId !== id)));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canCreate) {
      return;
    }

    onCreate({
      title: title.trim(),
      description: description.trim(),
      caseType,
      priority,
      actions: actions.filter((action) => selectedActions.includes(action.id)).map((action) => action.label),
    });
  }

  return (
    <form className="caseForm" onSubmit={handleSubmit}>
      <div className="caseFormFields">
        <label className="field">
          <span className="fieldLabel">Title</span>
          <input type="text" name="title" value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>

        <label className="field">
          <span className="fieldLabel">Description</span>
          <textarea
            name="description"
            rows={4}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        <label className="field">
          <span className="fieldLabel">Case type</span>
          <select name="caseType" value={caseType} onChange={(event) => setCaseType(event.target.value)}>
            <option value="" disabled>
              Select case type
            </option>
            {caseTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="fieldLabel">Priority</span>
          <select name="priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="" disabled>
              Select priority
            </option>
            {priorityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        {actions.length === 0 && (
          <span
            className={canCreate ? "generateWrapper" : "generateWrapper hasTooltip"}
            data-tooltip={canCreate ? undefined : GENERATE_HINT}
          >
            <button
              className="secondaryButton generateButton"
              type="button"
              disabled={!canCreate || generating}
              aria-busy={generating}
              aria-describedby={canCreate ? undefined : "generate-hint"}
              onClick={generateActions}
            >
              {generating ? <span className="spinner" aria-hidden="true" /> : <span aria-hidden="true">✨</span>}
              {generating ? "Generating recommended actions…" : "Generate recommended actions"}
            </button>
            {!canCreate && (
              <span id="generate-hint" className="visuallyHidden">
                {GENERATE_HINT}
              </span>
            )}
          </span>
        )}

        {generating && (
          <div className="field" aria-hidden="true">
            <span className="skeleton skeletonRow" />
            <span className="skeleton skeletonRow short" />
          </div>
        )}

        {actions.length > 0 && (
          <fieldset className="field actionsField">
            <legend className="fieldLabel">Recommended actions</legend>
            {actions.map((action) => (
              <label key={action.id} className="actionOption">
                <input
                  type="checkbox"
                  name="actions"
                  value={action.id}
                  checked={selectedActions.includes(action.id)}
                  onChange={(event) => toggleAction(action.id, event.target.checked)}
                />
                {action.label}
              </label>
            ))}
          </fieldset>
        )}
      </div>

      <div className="caseFormFooter">
        <button className="primaryButton" type="submit" disabled={!canCreate}>
          Create
        </button>
      </div>
    </form>
  );
}
