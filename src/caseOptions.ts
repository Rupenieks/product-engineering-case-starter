type Option = {
  value: string;
  label: string;
};

export const caseTypeOptions: Option[] = [
  { value: "access", label: "🔑 Access" },
  { value: "maintenance", label: "🔧 Maintenance" },
  { value: "cleaning", label: "🧹 Cleaning" },
  { value: "guest_complaint", label: "💬 Guest complaint" },
  { value: "payment", label: "💳 Payment" },
  { value: "other", label: "📋 Other" },
];

export const priorityOptions: Option[] = [
  { value: "low", label: "🟢 Low" },
  { value: "medium", label: "🟡 Medium" },
  { value: "high", label: "🟠 High" },
  { value: "urgent", label: "🔴 Urgent" },
];

export function optionLabel(options: Option[], value: string) {
  return options.find((option) => option.value === value)?.label ?? value;
}
