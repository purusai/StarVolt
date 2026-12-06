export type Service = { _id: string; name: string; slug: string; description?: string };
export type User = { id: string; name: string; email: string; role: "owner" | "technician" };
export type RequestStatus = "pending" | "contacted" | "assigned" | "in_progress" | "completed" | "cancelled";
export type RepairRequest = {
  _id: string; requestNumber: string; status: RequestStatus; problemDescription: string;
  serviceAddress: string; createdAt: string;
  customerId?: { name: string; phone: string; email?: string };
  serviceId?: { name: string };
  assignedTechnician?: { name: string; email: string };
};
