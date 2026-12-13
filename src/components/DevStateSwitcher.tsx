import { useEffect, useState } from "react";
import type { JobStatus } from "../mockData";

const outcomes: { value: JobStatus; label: string }[] = [
  { value: "ready", label: "Ready" },
  { value: "failed", label: "Fail" },
  { value: "processing", label: "Never" },
];

type DevStateSwitcherProps = {
  outcome: JobStatus;
  onChange: (outcome: JobStatus) => void;
};

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export function DevStateSwitcher({ outcome, onChange }: DevStateSwitcherProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "q" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (isTypingTarget(event.target)) {
        return;
      }
      setVisible((value) => !value);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className="devSwitcher" role="group" aria-label="Mock job outcome">
      <span className="devSwitcherLabel">Mock jobs finish as</span>
      {outcomes.map((option) => (
        <button
          key={option.value}
          type="button"
          className={option.value === outcome ? "devSwitcherOption active" : "devSwitcherOption"}
          aria-pressed={option.value === outcome}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
      <span className="devSwitcherHint">Q to hide</span>
    </div>
  );
}
