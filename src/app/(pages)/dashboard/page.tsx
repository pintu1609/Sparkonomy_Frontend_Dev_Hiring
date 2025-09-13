
import Footer from "@/components/footer/footer";
import Graph from "@/components/graph/graph";
import InvoiceList from "@/components/invoice/invoicelist";
import Image from "next/image";

export default function Dashboard() {
    return (
        <div className="w-full h-full flex flex-col gap-6 bg-[#E7CDE7]">
            {/* Top bar */}
            <div className="flex justify-between items-center px-4 h-16 ">
                <button className="flex items-center gap-2 text-sm font-medium text-black">
                    <Image src="/image/back.svg" alt="Back" width={16} height={16} />
                    Back
                </button>
                <h2 className="text-lg font-semibold">Dashboard</h2>
                <Image
                    src="/image/profileimg.svg"
                    alt="Profile"
                    width={40}
                    height={40}
                    className="rounded-full"
                />
            </div>

            {/* Create Invoice Card */}
            <div className="px-4 bg-white rounded-t-4xl" >
                <div className="flex flex-col items-center justify-center bg-[#F2F2F2] rounded-3xl py-8 gap-4 shadow-sm mt-8">
                    <div className="w-16 h-16 flex items-center justify-center">
                        <Image src="/image/plus.svg" alt="Plus" width={60} height={60} />
                    </div>
                    {/* <h2 className="text-3xl font-semibold text-purple-700" >
                        Create New Invoice
                    </h2> */}
                    <h2 className="text-3xl font-semibold bg-clip-text text-transparent"
                        style={{
                            backgroundImage:
                                "linear-gradient(169.7deg, #DD2A7B 1.49%, #9747FF 42.07%, #334CCA 99.84%)",
                        }}>
                        Create New Invoice
                    </h2>
                    <p className="text-sm text-gray-500 text-center">
                        Start by creating and sending new invoice
                    </p>

                </div>
                <p className="text-md text-[#8134AF] my-8 cursor-pointer text-center">
                    Or Upload an existing invoice and set payment reminder
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-between">
                    <div className="flex flex-col gap-4 py-[16px] px-[12px] rounded-2xl border-2 border-[#F2F2F2]">
                        <div className="flex justify-between">
                            <h2 className="text-lg font-semibold text-[#999999]">Time Period</h2>
                            <p className="text-sm text-[#999999]">dd:mm:yyyy - dd:mm:yyyy</p>

                        </div>
                        <div className="flex gap-4">
                            <div className="w-max rounded-full px-4 py-2 bg-white border-2 border-[#F2F2F2]">
                                <p className="text-center text-[#999999] text-[14px] md:text-md">1 Month</p>
                            </div>
                            <div className="w-max rounded-full px-4 py-2 bg-[#F3E8FF] border-2 border-[#F2F2F2]">
                                <p
                                    className="text-center text-[14px] md:text-md font-semibold bg-clip-text text-transparent"
                                    style={{
                                        backgroundImage:
                                            "linear-gradient(169.7deg, #DD2A7B 1.49%, #9747FF 42.07%, #334CCA 99.84%)",
                                    }}
                                >
                                    3 Month
                                </p>
                            </div>
                            <div className="w-max rounded-full px-4 py-2 bg-white border-2 border-[#F2F2F2] flex items-center justify-center gap-2">
                                <Image src="/image/king.svg" alt="Plus" width={24} height={24} />
                                <p className="text-center text-[#999999] text-[14px] md:text-md">1 Year</p>
                            </div>
                        </div>

                        <div className="w-max rounded-full px-4 py-2 bg-white border-2 border-[#F2F2F2] flex items-center justify-center gap-2">
                            <Image src="/image/custom.svg" alt="Plus" width={16} height={16} />
                            <p className="text-center text-[#999999] text-md">Custom</p>
                        </div>

                    </div>


                    <div className="w-full md:w-1/3 flex flex-col gap-2 py-[16px] px-[12px] rounded-2xl border-2 border-[#F2F2F2] justify-center align-center">
                        <h2 className="text-lg font-semibold text-[#999999]">
                            Total Earning
                        </h2>
                        <p className="text-2xl font-semibold text-[#8134AF]">
                            $ 1,25,000
                        </p>
                    </div>

                    <div className="w-full md:w-1/3 flex justify-between gap-4">
                        <div className="w-1/2 flex flex-col gap-2 py-[16px] px-[12px] rounded-2xl border-2 border-[#F2F2F2] justify-center align-center">
                            <h2 className="text-[16px] font-semibold text-[#999999]">
                                Payment Awaited
                            </h2>
                            <p className="text-2xl font-semibold text-[#8134AF]">
                                $ 25,000
                            </p>

                        </div>
                        <div className="w-1/2 flex flex-col gap-2 py-[16px] px-[12px] rounded-2xl border-2 border-[#F2F2F2] justify-center align-center">
                            <h2 className="text-[16px] font-semibold text-[#999999]">
                                Payment Overdue
                            </h2>
                            <p className="text-2xl font-semibold text-[#8134AF]">
                                $ 25,000
                            </p>
                        </div>
                    </div>

                </div>
                <div className="my-8">

                    <Graph />
                </div>

                <div className=" flex flex-col gap-4">

                    <div className="w-full flex justify-between">
                        <p className="text-[16px] font-semibold text-[#999999]">Your Invoices</p>
                        <Image src="/image/dropblackarrow.svg" alt="" height={24} width={24} />


                    </div>

                    <InvoiceList />
                </div>


                <div className="bg-[#F2F2F2] h-[2px] w-full my-8 "></div>

                <Footer />
            </div>
        </div>
    );
}
