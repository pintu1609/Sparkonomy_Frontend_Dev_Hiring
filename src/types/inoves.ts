export type InvoiceStatus =
  | "Update Status"
  | "Unpaid"
  | "Disputed"
  | "Paid"
  | "Partially Paid"
  | "Overdue"
  | "Awaited"
  | "Draft";

export interface Invoice {
  id: number;
  title: string;
  amount: string;
  due: string;
  status: InvoiceStatus;
}
