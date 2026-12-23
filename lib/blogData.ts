// lib/blogData.ts
import {
  getBeyondTimesReachContent,
  getTheStoryOfATelephoneContent,
  getProblemsOrChallengesContent,
  getEverythingWasPerfectContent,
  getTheRiseOfStudyhubContent,
  getBuildingAProductContent,
  getImgstatContextContent,
  getImgstatV2Content,
  getDepartmentalOperationsDigitalizationContent,
  getTheLossTheWinAndTheStageContent,
  getTheSummerOf157CommitsContent
} from './blog-content';

export interface BlogPost {
  id: string;
  category: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  readTime: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: '10',
    category: 'Technology',
    slug: 'the-loss-the-win-and-the-stage',
    title: 'The Loss, the Win, and the Stage',
    excerpt: 'I pitched FUSE in Ibadan and we didn\'t get selected. About a week later, FUSELearn won ₦50 million. Then I went back to Ilorin to talk about building AI agents.',
    content: getTheLossTheWinAndTheStageContent(),
    coverImage: '/assets/blog/the-loss-the-win-and-the-stage/unilorin-vc-recognition.webp',
    date: 'Dec 22, 2026',
    readTime: '4 min read',
    tags: ['Building', 'FUSE', 'FUSELearn', 'AI', 'Startups', 'Speaking']
  },
  {
    id: '11',
    category: 'Technology',
    slug: 'the-summer-of-157-commits',
    title: 'The Summer of 157 Commits',
    excerpt: 'My SIWES at QuCoon: Lagos traffic, learning Kotlin during exams, two backend systems, and becoming five times the engineer I was when I started.',
    content: getTheSummerOf157CommitsContent(),
    coverImage: '/assets/blog/the-summer-of-157-commits/last-day-team-cover.webp',
    date: 'Nov 22, 2026',
    readTime: '7 min read',
    tags: ['SIWES', 'Internship', 'QuCoon', 'Kotlin', 'Backend', 'AWS', 'Growth']
  },
  {
    id: '9',
    category: 'Technology',
    slug: 'why-nothing-works',
    title: 'Departmental Operations: Why Nothing Works And What We\'re Going To Do About It',
    excerpt: 'Every year new excos inherit WhatsApp groups, lost screenshots, and systems that only worked because one person held it together. Then that person graduates and it all falls apart.',
    content: getDepartmentalOperationsDigitalizationContent(),
    coverImage: 'https://res.cloudinary.com/duuu5uos5/image/upload/v1786145818/64b22428-cba3-45f5-b349-c332138774f7_fi7o7x.png',
    date: 'Aug 2, 2026',
    readTime: '4 min read',
    tags: ['Operations', 'Infrastructure', 'Leadership', 'Systems']
  },
  {
    id: '8',
    category: 'Technology',
    slug: 'imgstat-v2',
    title: 'imgstat v2 — giving AI the image context it actually needs',
    excerpt: 'imgstat started as a tiny renamer. But once I began using it — and really thinking about what AI coding tools *need* — it quickly outgrew that label.',
    content: getImgstatV2Content(),
    coverImage: 'https://res.cloudinary.com/duuu5uos5/image/upload/v1770490644/WhatsApp_Image_2026-02-07_at_19.28.05_1_ifdhzv.jpg',
    date: 'Feb 26, 2026',
    readTime: '3 min read',
    tags: ['imgstat', 'tool', 'ai', 'developer']
  },
  {
    id: '7',
    category: 'Technology',
    slug: 'imgstat-giving-ai-context',
    title: 'imgstat — giving AI context about your images',
    excerpt: 'LLMs can’t see your images. They also can’t infer dimensions unless you explicitly tell them. That gap is what imgstat solves.',
    content: getImgstatContextContent(),
    coverImage: 'https://res.cloudinary.com/duuu5uos5/image/upload/v1770490644/WhatsApp_Image_2026-02-07_at_19.28.05_1_ifdhzv.jpg',
    date: 'Feb 7, 2026',
    readTime: '3 min read',
    tags: ['cli', 'tooling', 'ai', 'npm', 'productivity']
  },
  {
    id: '6',
    category: 'Technology',
    slug: 'building-a-product',
    title: 'Building a Product',
    excerpt: 'At some point, speed stops being about how fast you can write features, and starts being about how well your decisions age.',
    content: getBuildingAProductContent(),
    coverImage: 'https://res.cloudinary.com/duuu5uos5/image/upload/v1770038875/Screenshot_from_2026-02-02_14-00-51_ukzhuc.png',
    date: 'Feb 2, 2026',
    readTime: '3 min read',
    tags: ['Product', 'Engineering', 'Leadership', 'Infrastructure']
  },
  {
    id: '2',
    category: 'Write Ups',
    slug: 'the-story-of-a-telephone',
    title: 'The story of a Telephone',
    excerpt: '"No, it\'ll break her," he replied. "I\'d never want to be the reason why she\'s sad."',
    content: getTheStoryOfATelephoneContent(),
    coverImage: 'https://miro.medium.com/v2/resize:fit:640/format:webp/1*PU2IrCNSq1HO1Xdh8EebFw.jpeg',
    date: 'Jan 5, 2025',
    readTime: '7 min read',
    tags: ['Love', 'Motherhood', 'Cancer', 'Depression', 'Storytelling']
  },
  {
    id: '1',
    category: 'Write Ups',
    slug: 'beyond-times-reach',
    title: 'Beyond the Reach of Time',
    excerpt: 'I don\'t care if she forgets me a thousand times. I\'ll be here every time, waiting to remind her of us. I\'ll love her through the chaos, through the pain, and through the silence.',
    content: getBeyondTimesReachContent(),
    coverImage: 'https://images.unsplash.com/photo-1527574311754-da5f33012338?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    date: 'Feb 3, 2025',
    readTime: '5 min read',
    tags: ['Time', 'Amnesia', 'Literature', 'Health', 'Love']
  },
  {
    id: '3',
    category: 'Technology',
    slug: 'everything-was-perfect-until-it-wasnt',
    title: 'Everything Was Perfect — Until It Wasn\'t',
    excerpt: '3 Weeks. 5,000 Messages. 1 Major Setback.',
    content: getEverythingWasPerfectContent(),
    date: 'May 5, 2025',
    readTime: '4 min read',
    coverImage: 'https://res.cloudinary.com/dorypiien/image/upload/w_1000,c_fill,ar_1:1,g_auto,r_max,bo_5px_solid_white,b_rgb:262c35/v1748261264/deepseek_mermaid_20250526_ccff5e_gr7t4v.png',
    tags: ['WhatsApp Bot', 'AI', 'Node.js', 'Render', 'OOP']
  },
  {
    id: '4',
    category: 'Technology',
    slug: 'the-rise-of-studyhub',
    title: 'The Rise of StudyHub',
    excerpt: 'From a political campaign tool to a university-wide study resource platform - here\'s how StudyHub evolved to serve over 1,000+ students.',
    content: getTheRiseOfStudyhubContent(),
    coverImage: 'https://res.cloudinary.com/duuu5uos5/image/upload/v1752440213/study-hub-icon_nwnceb.png',
    date: 'July 13, 2025',
    readTime: '4 min read',
    tags: ['EdTech', 'University', 'Node.js', 'PHP', 'Academic']
  },
  {
    id: '5',
    category: 'Write Ups',
    slug: 'problems-or-challenges',
    title: 'Problems or Challenges?',
    excerpt: 'What do we define as problems and are they really a bad thing? The message here is to embrace what you call "problems" to be "challenges" and move on to the next category so you can solve bigger issues!',
    content: getProblemsOrChallengesContent(),
    coverImage: 'https://res.cloudinary.com/duuu5uos5/image/upload/w_800,h_600,c_fill,f_auto,q_auto/v1756814474/Gemini_Generated_Image_o86cpco86cpco86c_fwg7ai.png',
    date: 'Sep 2, 2025',
    readTime: '3 min read',
    tags: ['Life', 'Motivation', 'Challenges', 'Growth', 'Mindset']
  }
];

// Helper to parse date string to Date object for sorting
function parseDate(dateStr: string): Date {
  return new Date(dateStr);
}

// Sort posts by date (latest first)
function sortByLatest(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime());
}

// Function to get all blog posts (latest first)
export function getAllBlogPosts() {
  return sortByLatest(blogPosts);
}

// Function to get blog post by slug
export function getBlogPostBySlug(slug: string) {
  return blogPosts.find(post => post.slug === slug);
}

// Function to get related posts (excluding the current post, latest first)
export function getRelatedPosts(currentSlug: string, limit: number = 3) {
  return sortByLatest(blogPosts)
    .filter(post => post.slug !== currentSlug)
    .slice(0, limit);
}

// Function to get prioritized blog posts (Technology first, then others)
export function getPrioritizedBlogPosts() {
  const allPosts = getAllBlogPosts();
  const techPosts = allPosts.filter(post => post.category === 'Technology');
  const otherPosts = allPosts.filter(post => post.category !== 'Technology');

  return [...techPosts, ...otherPosts];
}
