import Script from "next/script";

const settings = {
  default_language: "pt",
  languages: ["pt", "en", "es"],
  native_language_names: 1,
  detect_browser_language: 1,
  flag_style: "2d",
  flag_size: 24,
  wrapper_selector: ".gtranslate_wrapper",
  alt_flags: { en: "usa", pt: "brazil" },
  horizontal_position: "inline",
};

export function LanguageSwitcher() {
  return (
    <>
      <div className="gtranslate_wrapper flex h-[22px] items-center gap-0.5" />
      <Script id="gtranslate-settings">{`window.gtranslateSettings=${JSON.stringify(settings)};`}</Script>
      <Script src="https://cdn.gtranslate.net/widgets/latest/flags.js" />
    </>
  );
}
