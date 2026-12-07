import Image from "next/image";
import { ContactSection } from "@/components/contact-section";
import { Divider } from "@/components/divider";
import { PostGrid } from "@/components/post-grid";
import { TeamRows } from "@/components/team-rows";
import { sectionEyebrow, sectionLead, sectionTitle } from "@/components/typography";
import { posts } from "@/content/posts";
import { WHATSAPP_URL } from "@/lib/site";

const cardTitle = "absolute left-0 w-full text-center font-kalista text-[24px] leading-[50px] text-ink";
const cardLink =
  "absolute left-0 mb-0 w-full text-center font-gotham text-[24px] leading-[50px] text-ink uppercase max-mobile:text-[23px] max-mobile:leading-[2em]";

const team = [
  {
    title: (
      <>
        Administradores
        <br />
        de Empresa
      </>
    ),
    text: "São como maestros de uma grande orquestra, garantindo que tudo funcione em perfeita harmonia. Com um olhar criativo e estratégico, eles transformam desafios em oportunidades, conduzindo nossa empresa rumo a um futuro promissor. Estão sempre prontos para inspirar e liderar com paixão e inovação!",
  },
  {
    title: "Contadores e auditores",
    text: "São os verdadeiros heróis dos bastidores, cuidando para que cada número faça sentido. Eles trazem clareza e segurança financeira, ajudando-nos a tomar decisões inteligentes. Com precisão e atenção aos detalhes, garantem que nossas histórias de sucesso sejam contadas com muita confiança e transparência.",
  },
  {
    title: "Advogados e associados",
    text: "A equipe jurídica é como um porto seguro, sempre pronta para nos proteger e guiar por águas legais com segurança. Com uma abordagem criativa e expertise em direito empresarial, eles asseguram que seguimos o caminho da integridade e conformidade. Estão sempre um passo à frente, cuidando para que possamos operar com confiança e tranquilidade.",
  },
];

function PrimaryBand() {
  return <div className="h-[50px] bg-primary max-laptop:h-[70px] max-mobilex:h-5" />;
}

function CardLink({ className }: { className: string }) {
  return (
    <p className={`${cardLink} ${className}`}>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        Saiba mais
      </a>
    </p>
  );
}

export default function Home() {
  return (
    <>
      <section className="-mt-[31px] flex min-h-[750px] items-center justify-center bg-night bg-[url(/images/hero-home.webp)] bg-[length:100%_auto] bg-center p-2.5 laptop:bg-fixed max-mobile:flex-wrap max-mobile:bg-[length:474px_auto] max-mobile:bg-right-bottom max-mobile:bg-no-repeat">
        <div className="h-[50px] max-mobile:w-full" />
        <div className="flex w-[33.187%] shrink-0 flex-col items-start justify-around gap-2.5 p-2.5 max-laptop:w-[538.547px] max-mobile:w-full max-mobile:items-center">
          <p className="eyebrow mb-0 text-[14px] text-white max-mobile:text-center max-mobile:text-[13px] max-mobile:tracking-normal">
            Holdings e Processos de M&amp;A
          </p>
          <h1 className="my-2.5 w-[97.139%] self-start font-kalista text-[48px] leading-[65px] tracking-[-2px] text-white max-laptop:w-[478.547px] max-laptop:max-w-[97.139%] max-mobile:text-center max-mobile:text-[30px] max-mobile:leading-[1.5]">
            Impulsionando Crescimento com Estratégia
          </h1>
          <p className="text-justify text-[22px] text-white max-mobile:text-[17px]">
            Oferecemos consultoria especializada para a criação e reorganização de holdings, desenvolvendo estruturas
            empresariais robustas, seguras e fiscalmente eficientes. Além disso, nossos serviços incluem suporte
            completo em processos de M&amp;A, desde a fase de análise e planejamento até a execução, sempre com foco em
            maximizar os resultados e minimizar riscos.
          </p>
          <a href={WHATSAPP_URL} className="btn px-5 py-[7px] text-[19px] max-mobile:self-center">
            Entre em contato
          </a>
        </div>
        <div className="h-5 w-[28.824%] p-2.5 max-laptop:w-[500px] max-mobile:w-full" />
      </section>

      <section className="bg-night max-tablet:px-8">
        <div className="boxed flex flex-col gap-2.5">
          <div className="h-[50px]" />
          <p className={`${sectionEyebrow} mb-0 text-primary max-mobile:text-[21px]`}>Sobre</p>
          <h2 className={`${sectionTitle} text-white max-mobile:text-[24px] max-mobile:leading-[1.5]`}>
            Uma breve apresentação
          </h2>
          <div className="text-justify text-[20px] text-white max-mobile:text-[17px]">
            <p>
              Sinta-se á vontade para conhecer nossas soluções personalizadas! Somos mais do que uma empresa de
              consultoria; somos parceiros leais em sua jornada rumo ao sucesso. Combinando quase 25 anos de expertise
              acumulada, temos o prazer de ajudar empresas a navegar no dinâmico mundo dos negócios, oferecendo
              serviços especializados em fusões e aquisições, valuation e desenvolvimento de holdings.
            </p>
            <p>
              Nossa equipe é apaixonada pelo que faz e está sempre pronta para transformar desafios em oportunidades
              únicas. Acreditamos que cada cliente é especial, e é por isso que nos dedicamos a criar soluções sob
              medida que realmente façam a diferença. Nossa abordagem é colaborativa e transparente, valorizando a
              construção de relações de confiança e lealdade. Seja na elaboração de acordos de sócios ou em
              estratégias complexas de M&amp;A, estamos aqui para garantir que suas metas se tornem realidade, sempre
              com um toque de inovação e visão de futuro.
            </p>
            <p>
              Aqui, celebramos cada conquista junto com você. Estamos comprometidos em oferecer não apenas serviços de
              alta qualidade, mas também uma experiência enriquecedora e satisfatória. Nossa lealdade ao cliente é a
              base de nosso trabalho, e nos orgulhamos de transformar suas ambições em resultados tangíveis e
              duradouros. Entre em contato e descubra como podemos colaborar para o seu sucesso!
            </p>
          </div>
          <a href={WHATSAPP_URL} className="btn my-4 self-center px-[50px] py-2.5 text-[15px]">
            Saiba mais
          </a>
          <div className="h-[30px] max-mobilex:hidden" />
        </div>
      </section>

      <PrimaryBand />

      <section className="p-2.5 max-tablet:px-8 max-tablet:py-0">
        <div className="boxed flex flex-col justify-center gap-2.5">
          <div className="h-[50px]" />
          <h2 className={`${sectionEyebrow} text-heading max-mobile:text-[21px]`}>Serviços</h2>
          <p className={`${sectionTitle} mb-0 max-mobile:text-[24px] max-mobile:leading-[1.5]`}>
            Principais formas de ajudar você
          </p>
          <p className={`${sectionLead} max-laptop:text-justify`}>
            Protegemos o que é mais importante para você: o seu patrimônio. Criamos soluções jurídicas seguras e
            personalizadas, como holdings familiares, para que seus bens estejam sempre cuidados e preparados para o
            futuro. Estamos ao seu lado em cada etapa, garantindo que seu legado continue nas melhores mãos.
          </p>
        </div>
      </section>

      <section className="p-2.5">
        <div className="boxed flex items-center justify-center max-mobile:flex-wrap wide:max-w-[856px]">
          <div className="relative flex w-2/5 flex-col justify-between p-2.5 max-mobile:w-full max-mobile:items-center max-mobile:justify-center">
            <h3
              className={`${cardTitle} top-[30%] max-laptop:top-[40%] max-laptop:text-[21px] max-laptop:leading-[34px] max-laptop:tracking-[-0.7px] max-tablet:top-[35%] max-mobilex:top-[30%] max-mobile:text-[23px] max-mobile:leading-[1.5] max-mobile:tracking-normal wide:top-[35%]`}
            >
              M&amp;A <br />
              Compra e Venda de Empresas
            </h3>
            <CardLink className="top-[60%] max-laptop:top-[65%] max-tablet:top-[60%] max-mobilex:top-[70%] max-mobile:top-[55%] wide:top-[65%]" />
            <Image src="/images/service-ma.webp" alt="" width={361} height={624} className="mx-auto h-auto max-w-full" />
          </div>
          <div className="relative flex w-1/2 flex-col p-2.5 max-mobile:w-full">
            <Image
              src="/images/service-holdings.webp"
              alt=""
              width={409}
              height={708}
              className="mx-auto h-auto max-w-full"
            />
            <h3 className={`${cardTitle} top-[40%] max-laptop:leading-[42px] max-mobile:text-[23px] max-mobile:leading-[1.5]`}>
              Desenvolvimento
              <br /> de Holdings
            </h3>
            <CardLink className="top-[91.569%] max-tablet:top-[58%]" />
          </div>
          <div className="relative flex w-2/5 flex-col items-center justify-center p-2.5 max-mobile:w-full">
            <Image
              src="/images/service-valuation.webp"
              alt=""
              width={361}
              height={624}
              className="mx-auto h-auto max-w-full"
            />
            <h3 className={`${cardTitle} top-[43%]`}>Valuation</h3>
            <CardLink className="top-[60%]" />
          </div>
        </div>
      </section>

      <Divider className="max-tablet:px-8" />

      <section className="mt-2.5 p-2.5 max-tablet:px-8 max-tablet:py-0">
        <div className="boxed flex flex-col justify-center gap-2.5">
          <h2 className={`${sectionEyebrow} text-heading max-mobile:text-[23px]`}>equipe</h2>
          <p className={`${sectionTitle} mb-0 max-mobile:text-[23px] max-mobile:leading-[1.5]`}>
            Conte com nossos especialistas
          </p>
          <p className={`${sectionLead} max-mobile:text-justify`}>
            Nosso time é formado por profissionais experientes, dedicados a criar soluções sob medida, respeitando suas
            particularidades e entendendo que cada decisão reflete o futuro de quem você ama.
          </p>
        </div>
      </section>

      <TeamRows rows={team} />
      <div className="h-[50px]" />
      <PrimaryBand />

      <section className="mb-[45px] p-2.5 max-tablet:px-8 max-tablet:py-0">
        <div className="boxed flex flex-col justify-center gap-y-5">
          <h2 className={`${sectionEyebrow} my-2.5 text-heading max-mobile:text-[23px]`}>Blog</h2>
          <p className="my-2.5 text-center font-kalista text-[28px] leading-[25px] max-mobile:text-[23px] max-mobile:leading-[1.6]">
            As tendências do mercado e dos negócios
          </p>
          <p className={`${sectionLead} max-laptop:text-[21px]`}>
            Nosso time é formado por profissionais experientes, dedicados a criar soluções sob medida, respeitando suas
            particularidades e entendendo que cada decisão reflete o futuro de quem você ama.
          </p>
          <PostGrid posts={posts.slice(0, 3)} ratio="tall" />
          <div className="h-5 max-mobilex:hidden" />
        </div>
      </section>

      <div className="mb-5">
        <ContactSection tone="dark" />
      </div>
    </>
  );
}
