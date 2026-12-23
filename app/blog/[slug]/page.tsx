import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import BlogCard from '../../../components/BlogCard';
import { getBlogPostBySlug, getRelatedPosts, blogPosts } from '../../../lib/blogData';

type Params = Promise<{ slug: string }>

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  if (!slug) return { title: 'Post Not Found' };
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const postUrl = `https://isaac0yen.com/blog/${slug}`;

  return {
    title: `${post.title} | Oyeniyi Isaac`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: postUrl,
      siteName: 'Oyeniyi Isaac',
      type: 'article',
      publishedTime: post.date,
      authors: ['Oyeniyi Isaac Inioluwa'],
      images: post.coverImage
        ? [
            {
              url: post.coverImage,
              secureUrl: post.coverImage,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : [],
      creator: '@isaac0yen',
    },
    keywords: post.tags,
    authors: [{ name: 'Oyeniyi Isaac Inioluwa' }],
    publisher: 'https://isaac0yen.com',
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  if (!slug) return notFound();
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(slug);
  return (
    <div className="min-h-screen bg-white">
      <article className="py-8 md:py-16 lg:py-24 border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <header className="mb-8 md:mb-12 max-w-3xl mx-auto">
            <div className="flex items-center text-xs md:text-sm text-gray-500 mb-4 md:mb-6">
              <span>{post.date}</span>
              <span className="mx-2 md:mx-3">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-5 md:mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs md:text-sm text-gray-500"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {post.slug !== 'building-a-product' && post.slug !== 'imgstat-giving-ai-context' && post.slug !== 'imgstat-v2' && post.coverImage && (
              <div className="relative h-48 md:h-80 lg:h-96 w-full overflow-hidden mb-6 md:mb-8 rounded-lg bg-gray-100">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </header>

          <div
            className="max-w-3xl mx-auto overflow-hidden break-words"
            dangerouslySetInnerHTML={{ __html: post.content }}
          ></div>
        </div>
        <footer className="mt-8 md:mt-16 pt-6 md:pt-8 border-t border-gray-200 max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <span className="text-black font-bold text-sm md:text-base">Share:</span>
              <div className="flex flex-wrap gap-2 md:gap-3">
                <a
                  href={`https://x.com/intent/tweet?url=https://isaac0yen.com/blog/${post.slug}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-black transition"
                  aria-label="Share on X (Twitter)"
                >
                  <svg
                    className="w-4 h-4 md:w-5 md:h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=https://isaac0yen.com/blog/${post.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-black transition"
                  aria-label="Share on Facebook"
                >
                  <svg
                    className="w-4 h-4 md:w-5 md:h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=https://isaac0yen.com/blog/${post.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-black transition"
                  aria-label="Share on LinkedIn"
                >
                  <svg
                    className="w-4 h-4 md:w-5 md:h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                  </svg>
                </a>
              </div>
            </div>

            <Link
              href="/blog"
              className="px-4 py-2 rounded-md bg-black text-white font-medium hover:bg-gray-800 transition whitespace-nowrap text-sm md:text-base w-full sm:w-auto text-center">
              ← Back to blog
            </Link>
          </div>
        </footer>
      </article>

      {relatedPosts.length > 0 && (
        <section className="py-8 md:py-16 lg:py-20 bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="mb-6 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-black">
                Related posts
              </h2>
            </div>

            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-4 -mx-4 px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <div key={relatedPost.id} className="shrink-0 w-[78%] snap-start md:w-auto">
                  <BlogCard
                    category={relatedPost.category}
                    slug={relatedPost.slug}
                    title={relatedPost.title}
                    excerpt={relatedPost.excerpt}
                    coverImage={relatedPost.coverImage}
                    date={relatedPost.date}
                    readTime={relatedPost.readTime}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}