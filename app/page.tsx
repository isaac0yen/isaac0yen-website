/* eslint-disable react/no-unescaped-entities */
// app/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import workExperiences from '../lib/workPlace';
import speakingItems from '../lib/speaking';
import { getPrioritizedBlogPosts } from '../lib/blogData';
import BlogCard from '../components/BlogCard';
import SpeakingGallery from '../components/SpeakingGallery';
import BrandsCloud from '../components/BrandsCloud';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-white text-black min-h-screen flex items-center border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-3xl md:text-6xl font-bold mb-4">
                Hi, I'm Isaac Oyeniyi
              </h1>
              <p className="text-gray-600 mb-8 text-base md:text-lg leading-relaxed">
                I work across product engineering, backend systems, and infrastructure. Currently serving as CTO at Fuse Varsity.
              </p>
              <div className="flex space-x-4">
                <Link
                  href="/contact"
                  className="px-5 py-2.5 md:px-6 md:py-3 bg-black text-white border border-black font-semibold hover:bg-white hover:text-black transition duration-300"
                >
                  Contact Me
                </Link>
                <Link
                  href="/work"
                  className="px-5 py-2.5 md:px-6 md:py-3 border border-black text-black font-semibold hover:bg-black hover:text-white transition duration-300"
                >
                  View My Work
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-72 h-96 md:w-96 md:h-[28rem] overflow-hidden border-2 border-black">
                <Image
                  src="/assets/me-2.jpeg"
                  alt="Oyeniyi Isaac"
                  fill
                  className="object-cover object-bottom scale-130 origin-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Places I've Worked */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-black">My Career so far.</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Places I've worked and the systems I've contributed to.
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-4 -mx-4 px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {["My Genius", "Fuse Varsity", "Qucoon"]
              .map(name => workExperiences.find(exp => exp.companyName === name))
              .filter((experience): experience is NonNullable<typeof experience> => Boolean(experience))
              .map((experience, index) => (
                <div key={index} className="shrink-0 w-[78%] snap-start md:w-auto">
                <div className="h-full bg-white overflow-hidden border-2 border-black hover:bg-gray-50 transition duration-300">
                  <div className="relative h-48 w-full border-b-2 border-black">
                    <Image
                      src={experience.imageSrc}
                      alt={experience.companyName}
                      layout="fill"
                      objectFit="contain"
                      className="p-4"
                    />
                  </div>                <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-black">{experience.companyName}</h3>
                    <p className="text-gray-600 mb-4">
                      {experience.role} • {experience.period}
                    </p>
                    {experience.description && (
                      <p className="text-sm text-gray-700 italic mb-3 border-l-2 border-gray-300 pl-2">
                        {experience.description}
                      </p>
                    )}
                    {experience.link && (
                      <Link
                        href={experience.link}
                        className="text-black hover:text-gray-600 font-semibold inline-flex items-center group border-b-2 border-black hover:border-gray-600 transition"
                      >
                        Visit Website
                        <svg className="w-4 h-4 ml-1 transition transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                      </Link>
                    )}
                  </div>
                </div>
                </div>
              ))}
          </div>          <div className="text-center mt-10">
            <Link
              href="/work"
              className="px-6 py-3 bg-black text-white border border-black font-semibold hover:bg-white hover:text-black transition duration-300"
            >
              View All Work Experience
            </Link>
          </div>

          {/* Brands worked with */}
          <div className="mt-14 md:mt-16 pt-10 md:pt-12 border-t border-gray-200">
            <h3 className="text-center text-2xl font-bold mb-6 md:mb-8 text-black">Brands worked with</h3>
            <BrandsCloud />
          </div>
        </div>
      </section>

      {/* Speaking & Events (top 3 from lib/speaking.ts; the rest live on /speaking) */}
      <section className="py-12 md:py-20 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl font-bold mb-4 text-black">Speaking & Events</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Workshops, masterclasses and talks I've led and taken part in.
            </p>
          </div>

          <SpeakingGallery items={speakingItems.slice(0, 3)} layout="teaser" />

          <div className="text-center mt-8 md:mt-10">
            <Link
              href="/speaking"
              className="px-6 py-3 bg-black text-white border border-black font-semibold hover:bg-white hover:text-black transition duration-300"
            >
              View All Speaking
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-black">Latest Blog Posts</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Insights, tutorials, and thoughts on technology and development
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-4 -mx-4 px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {getPrioritizedBlogPosts().slice(0, 3).map((post) => (
              <div key={post.id} className="shrink-0 w-[78%] snap-start md:w-auto">
                <BlogCard
                  slug={post.slug}
                  title={post.title}
                  excerpt={post.excerpt}
                  coverImage={post.coverImage || ''}
                  date={post.date}
                  readTime={post.readTime}
                  category={post.category}
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/blog"
              className="px-6 py-3 bg-black text-white border border-black font-semibold hover:bg-white hover:text-black transition duration-300"
            >
              View All Posts
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}