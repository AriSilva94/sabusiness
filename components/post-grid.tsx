import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/posts";

const ratios = {
  tall: "aspect-[10/7]",
  wide: "aspect-[100/54]",
};

export function PostGrid({
  posts,
  ratio = "wide",
  titleClassName = "leading-[1.4]",
  rowGapClassName = "gap-y-[35px]",
}: {
  posts: Post[];
  ratio?: keyof typeof ratios;
  titleClassName?: string;
  rowGapClassName?: string;
}) {
  return (
    <div className={`grid grid-cols-3 gap-x-[30px] ${rowGapClassName} max-tablet:grid-cols-2 max-mobile:grid-cols-1`}>
      {posts.map((post) => (
        <article
          key={post.slug}
          className="relative flex flex-col overflow-hidden rounded-[13px] bg-white shadow-[0_0_10px_0_rgba(0,0,0,0.15)]"
        >
          <Link
            href={`/${post.slug}`}
            tabIndex={-1}
            className={`relative block w-full overflow-hidden ${ratios[ratio]} max-mobile:aspect-[2/1]`}
          >
            <Image
              src={post.image}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 360px"
              className="object-cover"
            />
          </Link>
          <span className="absolute top-0 right-0 m-5 rounded-full bg-primary px-[1.2em] py-[0.6em] font-gotham text-xs leading-none font-medium text-white uppercase">
            Blog
          </span>
          <div className="mt-10 flex grow flex-col px-[30px] text-center">
            <h3 className={`mb-[25px] font-kalista text-[19px] text-ink ${titleClassName}`}>
              <Link href={`/${post.slug}`}>{post.title}</Link>
            </h3>
            <p className="mb-[25px] text-[15px] leading-normal text-muted">{post.excerpt}</p>
            <Link
              href={`/${post.slug}`}
              aria-label={`Leia mais: ${post.title}`}
              className="mb-5 font-gotham text-[15px] leading-6 font-medium text-body uppercase"
            >
              Leia mais »
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
