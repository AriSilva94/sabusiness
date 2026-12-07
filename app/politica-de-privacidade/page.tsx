import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacyHtml } from "@/content/legal";

export const metadata: Metadata = { title: "Política de privacidade" };

export default function PrivacidadePage() {
  return <LegalPage html={privacyHtml} />;
}
