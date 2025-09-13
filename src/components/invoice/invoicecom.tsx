import Image from "next/image";
import { Invoice, InvoiceStatus } from "@/types/inoves";

const statusColors:Record<InvoiceStatus, string> = {
  "Update Status": "bg-purple-600 text-white",
  Unpaid: "bg-gray-200 text-gray-600",
  Disputed: "bg-red-200 text-red-700",
  Paid: "bg-green-200 text-green-700",
  "Partially Paid": "bg-yellow-200 text-yellow-700",
  Overdue: "bg-red-200 text-red-700",
  Awaited: "bg-yellow-200 text-yellow-700",
  Draft: "bg-[#F2F2F2] text-[#999999]",

};
export default function InvoiceCom({invoice}: {invoice: Invoice}) {
    return (
         <div
          key={invoice.id}
          className="flex items-center justify-between rounded-2xl border-2 border-[#F2F2F2] bg-white px-4 py-3 shadow-sm"
        >
          {/* Left side */}
          <div>
            <h3 className="text-[14px] font-semibold text-[#6B7280] mb-2">
              {invoice.title}
            </h3>
            <p className="text-[12px] text-[#999999}">
              {invoice.amount}, Due: {invoice.due}
            </p>
          </div>

          {/* Status */}
          <div className="flex items-center gap-4">
          <span
            className={`px-[15px] py-[9px] flex items-center gap-2 text-sm font-semibold rounded-full ${statusColors[invoice.status]}`}
          >
            {invoice.status}
            {invoice.status === "Update Status" && (
              <Image
                src="/image/dropwhitearrow.svg"
                alt="Arrow"
                width={16}
                height={16}
              />
            )}
          </span>
          {invoice.status === "Overdue" || invoice.status === "Awaited" ? (
              <Image
                src="/image/notification.svg"
                alt="Arrow" 
                width={16}
                height={16}
                />
            ): invoice.status === "Draft" ? (
              <Image
                src="/image/draftmark.svg"
                alt="Arrow" 
                width={16}
                height={16}
                />
              
            ):null
              
            }
            </div>
        </div>
    );
}