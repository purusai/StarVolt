import type { RequestStatus } from "../types";
const labels: Record<RequestStatus, string> = {
  pending: "Pending", contacted: "Contacted", assigned: "Assigned",
  in_progress: "In progress", completed: "Completed", cancelled: "Cancelled"
};
export default function StatusBadge({ status }: { status: RequestStatus }) {
  return <span className={`status status-${status}`}>{labels[status]}</span>;
}
