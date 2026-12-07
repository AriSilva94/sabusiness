import Image from "next/image";

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`p-2.5 ${className}`}>
      <Image src="/images/divider.webp" alt="" width={867} height={2} className="mx-auto my-2.5 h-auto max-w-full" />
    </div>
  );
}
