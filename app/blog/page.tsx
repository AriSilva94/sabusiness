import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { PostGrid } from "@/components/post-grid";
import { sectionEyebrow, sectionLead } from "@/components/typography";
import { posts } from "@/content/posts";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <>
      <PageHero src="/images/hero-blog.webp" />

      <section className="mt-8">
        <div className="mx-auto flex max-w-[1140px] flex-col justify-center gap-2.5">
          <div className="h-2.5" />
          <p className={`${sectionEyebrow} mb-0 text-heading max-mobile:text-[23px]`}>Blog</p>
          <h1 className="text-center font-kalista text-[28px] leading-[25px] max-mobile:text-[23px] max-mobile:leading-[2]">
            As tendências do mercado e dos negócios.
          </h1>
          <p className={sectionLead}>
            Nosso time é formado por profissionais experientes, dedicados a criar soluções sob medida, respeitando suas
            particularidades e entendendo que cada decisão reflete o futuro de quem você ama.
          </p>
          <PostGrid posts={posts} titleClassName="leading-[31px]" />
        </div>
      </section>

      <div className="mb-5">
        <ContactSection />
      </div>
    </>
  );
}
