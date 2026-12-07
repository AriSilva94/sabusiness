import type { Metadata } from "next";
import { Divider } from "@/components/divider";
import { PageHero } from "@/components/page-hero";
import { sectionEyebrow, sectionTitle } from "@/components/typography";
import { WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Sobre" };

const quemSomos =
  "Somos especialistas em planejamento de holdings familiares, uma estrutura que não apenas organiza e protege o patrimônio, mas também facilita a transição segura e tranquila entre as gerações.";

const blocks = [
  { title: "QUEM SOMOS", text: quemSomos },
  { title: "QUEM SOMOS", text: quemSomos },
  {
    title: "NOSSA EQUIPE",
    text: "Nossa equipe é como uma grande família. Cada um de nós traz algo único para a mesa, e juntos, formamos um time criativo e inovador. Adoramos o que fazemos e isso se reflete em cada projeto que entregamos. Afinal, quando você ama o que faz, o resultado é sempre incrível!",
  },
  {
    title: "NOSSOS VALORES",
    text: "Levamos a sério a nossa missão de ser transparentes e íntegros. Queremos que você se sinta sempre bem-vindo e seguro conosco. Estamos aqui para caminhar ao seu lado, oferecendo apoio e soluções que realmente importam, sempre com um sorriso no rosto e o coração aberto.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHero src="/images/hero-sobre.webp" />

      <section className="mt-8 p-2.5">
        <div className="mx-auto flex max-w-[1140px] flex-col gap-2.5">
          <p className="eyebrow mb-0 text-[20px] text-heading max-mobile:text-center max-mobile:text-[21px]">Sobre a</p>
          <h1 className="font-kalista text-[35px] leading-[65px] tracking-[-2px] max-mobile:text-center max-mobile:text-[30px] max-mobile:leading-[1.5]">
            S.A BUSINESS
          </h1>
        </div>
      </section>

      <section className="p-2.5">
        <div className="mx-auto flex max-w-[1140px] flex-wrap">
          {blocks.map(({ title, text }, index) => (
            <div
              key={index}
              className={`flex w-1/2 flex-col gap-2.5 p-2.5 max-mobile:w-full ${index === 0 ? "max-mobile:items-center" : ""}`}
            >
              <h2 className="font-gotham-bold text-[26px] leading-none font-normal text-heading">{title}</h2>
              <p className="text-[20px]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      <section className="mb-5 p-2.5">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2.5">
          <h2 className={`${sectionEyebrow} text-heading max-mobile:text-[21px]`}>Serviços</h2>
          <p className={`${sectionTitle} mb-0 max-mobile:text-[24px] max-mobile:leading-[1.8]`}>
            Principais formas de ajudar você.
          </p>
          <a href={WHATSAPP_URL} className="btn self-center px-[50px] py-2.5 text-[15px]">
            Saiba mais
          </a>
        </div>
      </section>
    </>
  );
}
