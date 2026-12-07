import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed right-[21px] bottom-[85px] z-40 size-[50px]"
    >
      <Image src="/images/whatsapp.webp" alt="" width={150} height={150} className="size-full" />
    </a>
  );
}
