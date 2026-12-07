import type { Metadata } from "next";
import Image from "next/image";
import { ContactSection } from "@/components/contact-section";
import { Divider } from "@/components/divider";
import { TalentForm } from "@/components/forms";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Contato" };

export default function ContatoPage() {
  return (
    <>
      <PageHero src="/images/hero-contato.webp" />
      <div className="mt-8 h-2.5" />
      <h1 className="sr-only">Contato</h1>

      <ContactSection />

      <div className="h-[30px]" />
      <div className="mx-auto max-w-[1160px] px-2.5 pb-2.5">
        <Divider />
        <div className="h-[30px]" />
      </div>

      <section className="mb-5 p-2.5">
        <div className="mx-auto flex max-w-[1140px] max-mobile:flex-wrap">
          <div className="w-[35.982%] p-2.5 max-mobile:w-full">
            <Image
              src="/images/talentos.webp"
              alt="Profissionais da S.A Business analisando um tablet"
              width={353}
              height={526}
              className="mx-auto h-auto max-w-full"
            />
          </div>
          <div className="flex w-[60.2%] flex-col p-2.5 max-mobile:w-full">
            <div className="flex flex-col gap-2.5 p-2.5">
              <p className="eyebrow mb-0 text-[20px] text-heading max-mobile:text-center">Nossos talentos</p>
              <h2 className="font-kalista text-[28px] leading-[25px] max-mobile:text-center max-mobile:text-[23px]">
                Faça parte da nossa equipe
              </h2>
              <p className="text-justify text-[18px] leading-[30px]">
                Aqui na S.A Business acreditamos que todos possuem um talento especial para ser desenvolvido. Cadastre
                seu currículo e faça parte da nossa formação de talentos!
              </p>
            </div>
            <div className="p-2.5">
              <TalentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
