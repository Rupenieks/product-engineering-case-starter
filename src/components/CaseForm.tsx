import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { caseTypeOptions, priorityOptions } from "../caseOptions";
import { recommendedActions, type CaseValues, type SuggestedAction } from "../mockData";

const MOCK_GENERATE_DURATION_MS = 2000;
const GENERATE_HINT = "Fill in the title, description, case type and priority first, so the recommendations have context.";

type FormAction = SuggestedAction & {
  custom?: boolean;
};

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
  const [actions, setActions] = useState<FormAction[]>(suggestedActions);
  const [selectedActions, setSelectedActions] = useState(suggestedActions.map((action) => action.id));
  const [newAction, setNewAction] = useState("");
  const [generating, setGenerating] = useState(false);
  const generateTimer = useRef<number | undefined>(undefined);
  const customActionCount = useRef(0);

  useEffect(() => () => window.clearTimeout(generateTimer.current), []);

  const canCreate = title.trim() !== "" && description.trim() !== "" && caseType !== "" && priority !== "";
  const hasRecommendedActions = actions.some((action) => !action.custom);
  const newActionLabel = newAction.trim();

  // Mock of generating recommended actions from the entered case details.
  function generateActions() {
    setGenerating(true);
    generateTimer.current = window.setTimeout(() => {
      setActions((current) => [...recommendedActions, ...current.filter((action) => action.custom)]);
      setSelectedActions((current) => [...recommendedActions.map((action) => action.id), ...current]);
      setGenerating(false);
    }, MOCK_GENERATE_DURATION_MS);
  }

  function addCustomAction() {
    if (newActionLabel === "") {
      return;
    }

    const exists = actions.some((action) => action.label.toLowerCase() === newActionLabel.toLowerCase());
    if (!exists) {
      customActionCount.current += 1;
      const id = `custom-${customActionCount.current}`;
      setActions((current) => [...current, { id, label: newActionLabel, custom: true }]);
      setSelectedActions((current) => [...current, id]);
    }
    setNewAction("");
  }

  function handleNewActionKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      addCustomAction();
    }
  }

  function removeAction(id: string) {
    setActions((current) => current.filter((action) => action.id !== id));
    setSelectedActions((current) => current.filter((actionId) => actionId !== id));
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

        {!hasRecommendedActions && (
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

        <fieldset className="field actionsField">
          <legend className="fieldLabel">Actions</legend>
          {actions.map((action) => (
            <div key={action.id} className={action.custom ? "actionOption isCustom" : "actionOption"}>
              <label className="actionOptionLabel">
                <input
                  type="checkbox"
                  name="actions"
                  value={action.id}
                  checked={selectedActions.includes(action.id)}
                  onChange={(event) => toggleAction(action.id, event.target.checked)}
                />
                {action.label}
              </label>
              {action.custom && (
                <button
                  className="rowIconButton"
                  type="button"
                  onClick={() => removeAction(action.id)}
                  aria-label={`Remove action: ${action.label}`}
                >
                  ×
                </button>
              )}
            </div>
          ))}

          <div className="addActionRow">
            <input
              type="text"
              value={newAction}
              placeholder="Add your own action"
              aria-label="New action"
              onChange={(event) => setNewAction(event.target.value)}
              onKeyDown={handleNewActionKeyDown}
            />
            <button
              className="iconButton addActionButton"
              type="button"
              onClick={addCustomAction}
              disabled={newActionLabel === ""}
              aria-label="Add action"
            >
              ＋
            </button>
          </div>
        </fieldset>
      </div>

      <div className="caseFormFooter">
        <button className="primaryButton" type="submit" disabled={!canCreate}>
          Create
        </button>
      </div>
    </form>
  );
}
