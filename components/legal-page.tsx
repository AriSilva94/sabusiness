export function LegalPage({ html }: { html: string }) {
  return (
    <div className="mx-auto max-w-[1440px] p-2.5 text-[15px]" dangerouslySetInnerHTML={{ __html: html }} />
  );
}
