import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { termsHtml } from "@/content/legal";

export const metadata: Metadata = { title: "Termos de uso" };

export default function TermosPage() {
  return <LegalPage html={termsHtml} />;
}
