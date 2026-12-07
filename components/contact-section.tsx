import { ContactForm } from "./forms";

export function ContactSection({ tone = "light" }: { tone?: "light" | "dark" }) {
  if (tone === "dark") {
    return (
      <section className="bg-primary p-2.5 max-tablet:mt-6 max-tablet:px-8 max-tablet:py-0">
        <div className="boxed flex max-mobile:flex-wrap">
          <div className="flex w-[42.292%] flex-col justify-center gap-2.5 p-2.5 max-laptop:w-[490.469px] max-mobile:w-full">
            <p className="eyebrow mb-0 text-[20px] text-white max-laptop:my-2.5 max-mobile:text-center">contato</p>
            <h2 className="font-kalista text-[28px] leading-[25px] text-white max-laptop:my-2.5 max-mobile:text-center max-mobile:text-[22px] max-mobile:leading-[1.5]">
              Vamos conversar?
            </h2>
            <ContactText className="text-white max-laptop:text-[20px]" />
          </div>
          <div className="w-[5.887%] max-mobilex:hidden" />
          <div className="w-[50.522%] p-2.5 max-laptop:w-[458.688px] max-mobile:w-full">
            <div className="max-laptop:max-w-[442.688px]">
              <ContactForm tone="dark" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="p-2.5">
      <div className="mx-auto flex max-w-[1140px] max-mobile:flex-wrap">
        <div className="flex w-[42.292%] flex-col gap-2.5 p-2.5 max-mobile:w-full">
          <p className="eyebrow mb-0 text-[20px] text-heading max-mobile:text-center">contato</p>
          <h2 className="font-kalista text-[28px] leading-[25px] max-mobile:text-center max-mobile:text-[23px]">
            Vamos conversar?
          </h2>
          <ContactText />
        </div>
        <div className="w-[5.887%] p-2.5 max-mobile:w-full" />
        <div className="w-[50.522%] p-2.5 max-mobile:w-full">
          <ContactForm tone="light" />
        </div>
      </div>
    </section>
  );
}

function ContactText({ className = "" }: { className?: string }) {
  return (
    <p className={`text-justify text-[18px] leading-[30px] ${className}`}>
      Seria um grande prazer conhecer você e entender como podemos ajudar a proteger o seu patrimônio e garantir que
      ele continue crescendo protegidamente. Temos a experiência que você precisa e soluções personalizadas em gestão e
      desenvolvimento de holdings e processos M&amp;A.
    </p>
  );
}
