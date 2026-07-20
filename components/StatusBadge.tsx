import type { ReportStatus } from "@/data/reports";

const labels: Record<ReportStatus, string> = {
  verified: "Verified",
  misleading: "Misleading",
  "context-needed": "Context needed",
  unverified: "Unverified",
  mixed: "Mixed evidence"
};

export function StatusBadge({ status }: { status: ReportStatus }) {
  return <span className={`status status-${status}`}>{labels[status]}</span>;
}
