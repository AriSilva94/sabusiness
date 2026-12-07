import type { Metadata } from "next";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { gotham, gothamBold, kalista, montserrat, proxima } from "./fonts";
import "./globals.css";

const GTM_ID = "GTM-K9QJ5RD4";
const GA_ID = "G-7DXTKF6B21";
const ADOPT_ID = "aeade6c5-c15f-4cd7-9eda-8b8a4bcd8a94";

export const metadata: Metadata = {
  metadataBase: new URL("https://sabusiness.com.br"),
  title: {
    default: "S.A Business – Impulsionando Crescimento com Estratégia",
    template: "%s – S.A Business",
  },
  other: { "adopt-website-id": ADOPT_ID },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${kalista.variable} ${gotham.variable} ${gothamBold.variable} ${proxima.variable} ${montserrat.variable} antialiased`}
    >
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            className="invisible hidden"
          />
        </noscript>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-2"
        >
          Ir para o conteúdo
        </a>
        <SiteHeader />
        <main id="content" className="py-[30px]">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppFloat />
        <Script id="gtm">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <Script id="gtag">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        <Script src={`https://tag.goadopt.io/injector.js?website_code=${ADOPT_ID}`} />
      </body>
    </html>
  );
}
