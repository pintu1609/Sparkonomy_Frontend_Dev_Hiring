"use client";
import { invoices } from "@/Data/invoices";
import InvoiceCom from "./invoicecom";

import { Invoice } from "@/types/inoves";


export default function InvoiceList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {invoices.map((invoice: Invoice) => (
        <InvoiceCom key={invoice.id} invoice={invoice} />
      ))}
    </div>
  );
}
