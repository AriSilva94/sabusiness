import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/contact-section";
import { PostGrid } from "@/components/post-grid";
import { sectionEyebrow } from "@/components/typography";
import { getPost, posts } from "@/content/posts";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt, openGraph: { images: post.image } } : {};
}

export default async function PostPage({ params }: PageProps<"/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="mx-auto w-full px-[15px] tabletx:w-[64.6%] tabletx:px-0">
      <div className="p-2.5">
        <Image
          src={post.image}
          alt=""
          width={1536}
          height={864}
          priority
          sizes="(max-width: 1200px) 100vw, 65vw"
          className="h-auto w-full"
        />
      </div>
      <div className="flex flex-col justify-center gap-2.5 p-2.5">
        <div className="h-2.5" />
        <p className={`${sectionEyebrow} mb-0 text-heading max-mobile:text-[23px]`}>Blog</p>
        <h1 className="my-5 text-center font-kalista text-[28px] leading-[47px] max-mobile:text-[23px] max-mobile:leading-[2]">
          {post.title}
        </h1>
        <div
          className="text-justify text-[22px] leading-[30px] max-mobile:text-[17px]"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
        <PostGrid posts={posts.slice(0, 3)} rowGapClassName="gap-y-[131px]" />
      </div>
      <div className="mt-24">
        <ContactSection />
      </div>
    </article>
  );
}
