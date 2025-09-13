import Image from "next/image";

export default function Footer() {
    return <div className="w-full h-32 flex flex-col items-center justify-center mt-4">
        <h1 className="flex items-center"><span className="text-[#999999] text-2xl text-bold">Spark</span> <Image src="/image/footer.svg" alt="Arrow" width={12} height={12} /><span className="text-[#999999] text-2xl">nony</span></h1>

        <p className="text-sm text-[#999999]">sparking the creator economy</p>

    </div>;
}