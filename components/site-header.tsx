import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/lib/site";
import { LanguageSwitcher } from "./language-switcher";

export function SiteHeader() {
  return (
    <header className="flex p-5 max-tablet:flex-col max-tablet:items-center">
      <div className="flex w-[20.783%] shrink-0 flex-col items-end justify-center p-2.5 max-laptop:w-[287.75px] max-tabletx:w-1/5 max-tabletx:justify-start max-tablet:w-full max-tablet:items-center max-tablet:justify-center">
        <Link href="/" className="w-[94.814%] max-laptop:w-full max-laptop:max-w-[256.75px]">
          <Image
            src="/images/logo.webp"
            alt="S.A Business – Holdings, Avaliações e Negócios"
            width={1200}
            height={399}
            priority
            className="h-auto w-full"
          />
        </Link>
      </div>
      <nav
        aria-label="Menu principal"
        className="flex w-[51.161%] shrink-0 flex-col items-center justify-center p-2.5 max-laptop:w-[515.281px] max-tabletx:w-1/2 max-tablet:w-full"
      >
        <ul className="flex flex-wrap justify-center">
          {navLinks.map(({ href, label }) => (
            <li key={href} className="group">
              <Link
                href={href}
                className="block px-[19px] py-1 font-montserrat text-base leading-5 font-medium tracking-[-1px] text-body transition-colors group-not-first:ml-[30px] group-not-last:mr-[30px] hover:text-primary focus:text-primary max-laptop:text-[15px] max-laptop:group-not-first:ml-[6.5px] max-laptop:group-not-last:mr-[6.5px] max-mobile:px-4"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex w-[19%] shrink-0 flex-col items-center justify-center p-2.5 max-laptop:w-[181.469px] max-tabletx:w-[16.074%] max-tablet:w-full">
        <Link
          href="/contato"
          className="btn px-5 py-[7px] font-montserrat text-[15px] font-light tracking-[1.2px] [text-shadow:0_0_10px_rgba(0,0,0,0.3)] max-laptop:text-[13px]"
        >
          Contato
        </Link>
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-center justify-center p-2.5 max-tabletx:w-1/5 max-tabletx:flex-none max-tablet:w-full">
        <LanguageSwitcher />
      </div>
    </header>
  );
}
