import { withSeo, JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { BlogResources, BlogSearchHero, FeaturedPost, PostCard, categoryName } from "@/components/blog/BlogParts";
import BlogExplorer from "@/components/blog/BlogExplorer";
import { blogSite } from "@/data/blogSite";
import { getPosts } from "@/lib/blog";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/blog", {
  title: "Property Blog: Guides on Buying, Renting, Selling & Mortgages",
  description: blogSite.heroSubtitle,
});

// Posts published in the admin panel show up within a minute.
export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPosts();
  const [latest] = posts;
  const index = posts.map((p) => `${p.title} ${p.excerpt} ${categoryName(p.category)}`.toLowerCase());

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={[breadcrumbLd([["Blog", "/blog"]]), itemListLd(posts.map((p) => [p.title, `/blog/${p.category}/${p.slug}`]))]} />
      <BlogSearchHero crumbs={[["Blog"]]} title={blogSite.heroTitle} subtitle={blogSite.heroSubtitle} posts={posts} />

      {latest && (
        <section className="px-4 pt-12 sm:px-6 sm:pt-14">
          <div className="mx-auto max-w-6xl"><FeaturedPost post={latest} /></div>
        </section>
      )}

      <section id="guides" className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">All guides</span>
          <h2 className="mb-6 mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Find the answer you need</h2>
          <BlogExplorer index={index}>
            {posts.map((post) => <PostCard key={post.slug} post={post} as="h2" />)}
          </BlogExplorer>
        </div>
      </section>

      <BlogResources />
      <FaqWithGuide faqs={indexFaqs.blog()} />
    </div>
  );
}
