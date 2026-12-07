import Image from "next/image";

export function PageHero({ src }: { src: string }) {
  return (
    <div className="relative min-h-[80vh]">
      <Image src={src} alt="" fill priority sizes="100vw" className="object-cover" />
    </div>
  );
}
