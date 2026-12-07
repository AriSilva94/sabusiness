import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { TeamRows } from "@/components/team-rows";
import { sectionEyebrow, sectionLead, sectionTitle } from "@/components/typography";

export const metadata: Metadata = { title: "Equipe" };

const team = [
  {
    title: (
      <>
        Administradores
        <br />
        de Empresa
      </>
    ),
    text: "Nossos administradores são como maestros de uma grande orquestra, garantindo que tudo funcione em perfeita harmonia. Com um olhar criativo e estratégico, eles transformam desafios em oportunidades, conduzindo nossa empresa rumo a um futuro promissor. Estão sempre prontos para inspirar e liderar com paixão e inovação!",
  },
  {
    title: "Contadores e auditores",
    text: "Nossos profissionais são os verdadeiros heróis dos bastidores, cuidando para que cada número faça sentido. Eles trazem clareza e segurança financeira, ajudando-nos a tomar decisões inteligentes. Com precisão e atenção aos detalhes, garantem que nossas histórias de sucesso sejam contadas com muita confiança e transparência.",
  },
  {
    title: "Advogados e associados",
    text: "Nossa equipe jurídica é como um porto seguro, sempre pronta para nos proteger e guiar por águas legais com segurança. Com uma abordagem criativa e expertise em direito empresarial, eles asseguram que seguimos o caminho da integridade e conformidade. Estão sempre um passo à frente, cuidando para que possamos operar com confiança e tranquilidade.",
  },
];

export default function EquipePage() {
  return (
    <>
      <PageHero src="/images/hero-equipe.webp" />

      <section className="mt-8 max-mobile:px-8">
        <div className="mx-auto flex max-w-[1140px] flex-col justify-center gap-2.5">
          <p className={`${sectionEyebrow} mb-0 text-heading max-mobile:text-[23px]`}>equipe</p>
          <h1 className={`${sectionTitle} max-mobile:text-[23px] max-mobile:leading-[2]`}>
            Conte com nossos especialistas.
          </h1>
          <p className={`${sectionLead} max-mobile:text-justify`}>
            Nosso time é formado por profissionais experientes, dedicados a criar soluções sob medida, respeitando suas
            particularidades e entendendo que cada decisão reflete o futuro de quem você ama.
          </p>
        </div>
      </section>

      <TeamRows
        rows={team}
        className="[&>:first-child]:py-0 max-mobile:[&_h3]:leading-[2] max-mobile:[&_p]:px-2 max-laptop:[&_p]:leading-6"
      />
      <div className="h-[30px]" />
      <div className="mb-10">
        <ContactSection />
      </div>
    </>
  );
}
