import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { sectionEyebrow, sectionLead, sectionTitle } from "@/components/typography";
import { WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Serviços" };

const services = [
  {
    titles: ["M&A", "Compra e Venda de Empresas"],
    text: "Consultoria especializada para você que precisa vender sua empresa.",
  },
  { titles: ["Desenvolvimento de Holdings"], text: "Análise e desenvolvimento de holdings familiares." },
  { titles: ["Valuation"], text: "Avaliação completa da sua empresa, bem como oportunidades e ameaças." },
  { titles: ["Proteção Patrimonial"], text: "Protegemos seus bens, garantindo segurança para o futuro." },
  { titles: ["Eficiência Tributária"], text: "Trabalhamos para reduzir impostos, sempre preservando o que é seu." },
  {
    titles: ["Centralização da Gestão"],
    text: "Simplificamos a administração dos ativos da sua família de forma confiável.",
  },
  {
    titles: ["Planejamento Sucessório"],
    text: "Ajudamos você a planejar o futuro da sua família, garantindo que tudo esteja em ordem para as próximas gerações.",
  },
  {
    titles: ["Governança Familiar"],
    text: "Criamos regras para manter a harmonia e a continuidade, com a lealdade que você merece",
  },
  {
    titles: ["Reestruturação de Ativos"],
    text: "Reorganizamos seu patrimônio de forma eficiente, com o suporte de especialistas.",
  },
];

export default function ServicosPage() {
  return (
    <>
      <PageHero src="/images/hero-servicos.webp" />

      <section className="mt-8 max-mobile:px-8">
        <div className="mx-auto flex max-w-[1140px] flex-col justify-center gap-2.5">
          <p className={`${sectionEyebrow} mb-0 text-heading max-mobile:text-[21px]`}>Serviços</p>
          <h1 className={`${sectionTitle} max-mobile:text-[24px] max-mobile:leading-[1.8]`}>
            Principais formas de ajudar você.
          </h1>
          <p className={`${sectionLead} max-mobile:text-justify`}>
            Na S.A Business, protegemos o que é mais importante para você: o seu patrimônio. Criamos soluções jurídicas
            seguras e personalizadas, como holdings familiares, para que seus bens estejam sempre cuidados e preparados
            para o futuro. Estamos ao seu lado em cada etapa, garantindo que seu legado continue nas melhores mãos.
          </p>
        </div>
      </section>

      <section className="p-2.5">
        <div className="mx-auto flex max-w-[1140px] flex-wrap items-start justify-around gap-4 max-mobile:gap-x-0">
          {services.map(({ titles, text }) => (
            <div
              key={text}
              className="flex min-h-80 w-[30%] shrink-0 flex-col items-center justify-evenly self-center rounded-[35px] border-[3px] border-body px-2.5 max-tablet:w-[45%] max-mobile:w-full"
            >
              {titles.map((title) => (
                <h2 key={title} className="text-center font-kalista text-[21px] leading-[34px]">
                  {title}
                </h2>
              ))}
              <p className="text-justify text-[19px] leading-[22px] max-mobile:text-[17px]">{text}</p>
            </div>
          ))}
          <div className="py-2">
            <a href={WHATSAPP_URL} className="btn px-[50px] py-2.5 text-[15px]">
              Saiba mais
            </a>
          </div>
        </div>
      </section>

      <div className="h-[30px]" />
      <div className="mb-5">
        <ContactSection />
      </div>
    </>
  );
}
