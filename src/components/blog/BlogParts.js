import Link from "next/link";
import {
  ArrowRight, BookOpen, Calculator, ChevronRight, Clock, Compass, House, KeyRound, Landmark,
  LineChart, Map, MapPin, Scale, Search, Tag, TrendingUp, Truck, Wallet,
} from "lucide-react";
import { blogSite } from "@/data/blogSite";

// Shared blog pieces for the UK and US sites. Pages pass in the posts (see
// lib/blog.js); cities, calculators and advisor pages come from data/blogSite.js.

const STYLE = {
  "home-buying": { icon: House, bg: "from-primary to-secondary" },
  "home-selling": { icon: Tag, bg: "from-indigo-900 to-primary" },
  renting: { icon: KeyRound, bg: "from-secondary to-sky-600" },
  "property-investing": { icon: TrendingUp, bg: "from-secondary to-primary" },
  "cost-of-living": { icon: Wallet, bg: "from-sky-600 to-primary" },
  "moving-house": { icon: Truck, bg: "from-primary to-sky-600" },
  "city-guides": { icon: Map, bg: "from-indigo-900 to-secondary" },
  mortgages: { icon: Landmark, bg: "from-primary to-indigo-900" },
  "property-laws-taxes": { icon: Scale, bg: "from-indigo-900 to-sky-700" },
  "property-market": { icon: LineChart, bg: "from-sky-700 to-primary" },
};
const style = (cat) => STYLE[cat] || { icon: BookOpen, bg: "from-primary to-secondary" };

export const categoryName = (slug) => blogSite.categories.find((c) => c.slug === slug)?.name || "Guide";
export const postUrl = (p) => `/blog/${p.category}/${p.slug}`;
export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString(blogSite.country === "UK" ? "en-GB" : "en-US", { day: "numeric", month: "short", year: "numeric" }) : "";
export const readTime = (p) =>
  p.readTime || `${Math.max(1, Math.round(String(p.content || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200))} min read`;

// Cover for a post: its photo when it has one, otherwise a branded panel.
export function PostCover({ post, big = false }) {
  if (post.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={post.image} alt={big ? post.imageAlt || "" : ""} width={1600} height={900} loading={big ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
    );
  }
  const s = style(post.category);
  const Icon = s.icon;
  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${s.bg} ${big ? "p-8" : "p-5"} text-white`}>
      <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 transition duration-500 group-hover:scale-125" />
      <span className="absolute -bottom-12 right-12 h-28 w-28 rounded-full bg-white/10" />
      <Icon className={`relative opacity-90 transition duration-500 group-hover:scale-110 ${big ? "h-14 w-14" : "h-8 w-8"}`} />
      <span className="relative text-xs font-bold uppercase tracking-[0.18em] text-white/85">{categoryName(post.category)}</span>
    </div>
  );
}

export function PostCard({ post, as: H = "h3" }) {
  return (
    <Link href={postUrl(post)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
      <div className="aspect-[16/9] overflow-hidden"><PostCover post={post} /></div>
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-primary-light px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">{categoryName(post.category)}</span>
        <H className="mt-3 line-clamp-2 text-base font-bold leading-snug text-heading transition group-hover:text-primary">{post.title}</H>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-body">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-muted">
          <span className="flex flex-wrap items-center gap-x-3">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {readTime(post)}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-primary transition group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export function FeaturedPost({ post }) {
  return (
    <Link href={postUrl(post)} className="group grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_24px_60px_-24px_rgba(30,27,75,0.3)] transition duration-300 hover:-translate-y-1 md:grid-cols-2">
      <div className="aspect-video overflow-hidden md:aspect-auto md:min-h-[300px]"><PostCover post={post} big /></div>
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-600">Latest guide</span>
        <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-heading transition group-hover:text-primary sm:text-3xl">{post.title}</h2>
        <p className="mt-3 text-sm leading-7 text-body sm:text-base">{post.excerpt}</p>
        <p className="mt-5 flex items-center gap-3 text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {readTime(post)}</span>
        </p>
        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white shadow-md shadow-primary/25 transition group-hover:bg-primary-hover">
          Read guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

// Dark header with a centred title, a search box that filters the guide list
// (/blog?q=...#guides) and topic links underneath.
export function BlogSearchHero({ crumbs = [], title, subtitle, active = "", posts }) {
  const used = blogSite.categories.filter((c) => posts.some((p) => p.category === c.slug));
  const pill = (on) =>
    `shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${on ? "bg-primary text-white shadow-md shadow-primary/30" : "bg-white text-heading shadow-sm ring-1 ring-slate-200 hover:text-primary hover:ring-primary/40"}`;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#141042] px-4 pb-20 pt-8 sm:px-6 sm:pb-24 sm:pt-10">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#120c3a] via-[#1e1b6b] to-[#3b2a8f]" />
        <div className="absolute -left-24 top-0 -z-10 h-80 w-80 rounded-full bg-primary/40 blur-3xl" />
        <div className="absolute -right-24 -top-16 -z-10 h-96 w-96 rounded-full bg-secondary/40 blur-3xl" />
        <div className="absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:44px_44px]" />
        <svg aria-hidden="true" viewBox="0 0 1200 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-28 w-full text-white/10 sm:h-36">
          <path fill="currentColor" d="M0 160V96h60V64h40v32h30V40h50v56h40V72h36v24h44V28h56v68h30V56h46v40h40V84h50V36h40v60h34V60h44v36h52V20h60v76h36V68h44v28h40V48h50v48h36V76h40v20h50V40h46v56h44V64h40v32h34V88h46v72z" />
        </svg>
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-1 text-xs text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map(([label, href]) => (
              <span key={label} className="flex items-center gap-1">
                <ChevronRight size={13} />
                {href ? <Link href={href} className="hover:text-white">{label}</Link> : <span className="font-semibold text-white">{label}</span>}
              </span>
            ))}
          </nav>
          <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-14">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white text-balance sm:text-5xl">{title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-7 text-white/85 sm:text-lg">{subtitle}</p>
          </div>
          <form action="/blog" method="get" role="search" className="mx-auto mt-8 flex max-w-3xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-2xl shadow-black/30 sm:mt-10 sm:p-2 sm:pl-7">
            <label htmlFor="blog-search" className="sr-only">Search the blog</label>
            <Search className="h-5 w-5 shrink-0 text-muted sm:hidden" />
            <input id="blog-search" type="search" name="q" placeholder={blogSite.searchPlaceholder} className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-heading outline-none placeholder:text-muted sm:text-base" />
            <button type="submit" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-hover sm:px-7 sm:text-base">
              <Search className="hidden h-5 w-5 sm:block" /> Search
            </button>
          </form>
        </div>
      </section>
      <nav aria-label="Blog topics" className="border-b border-slate-100 bg-primary-light/50 px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center [&::-webkit-scrollbar]:hidden">
          <Link href="/blog" className={pill(!active)} aria-current={!active ? "page" : undefined}>All</Link>
          {used.map((c) => (
            <Link key={c.slug} href={`/blog/${c.slug}`} className={pill(active === c.slug)} aria-current={active === c.slug ? "page" : undefined}>{c.name}</Link>
          ))}
        </div>
      </nav>
    </>
  );
}

// Sidebar on article pages: advisor, cities, calculators and popular guides.
export function BlogSidebar({ current, posts }) {
  const guides = posts.filter((p) => p.slug !== current?.slug).slice(0, 4);
  return (
    <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-secondary to-indigo-900 p-6 text-white shadow-xl shadow-primary/20">
        <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
        <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider"><Compass className="h-3.5 w-3.5" /> Free guidance</span>
        <p className="relative mt-4 text-xl font-extrabold leading-snug">Not sure what to do next?</p>
        <p className="relative mt-2 text-sm leading-6 text-white/85">Step-by-step advice for buying, selling, renting or investing in {blogSite.country} property.</p>
        <ul className="relative mt-4 space-y-2">
          {blogSite.advisor.map((a) => (
            <li key={a.href}>
              <Link href={a.href} className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-primary">
                {a.title} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-sm font-extrabold uppercase tracking-wider text-heading">Explore cities</p>
          <Link href={blogSite.citiesHref} className="text-xs font-bold text-primary hover:underline">All cities</Link>
        </div>
        <ul className="mt-4 grid gap-2">
          {blogSite.cities.slice(0, 5).map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group flex items-center gap-2 rounded-xl border border-slate-100 p-2.5 transition hover:border-primary/30 hover:bg-primary-light/40">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-white"><MapPin className="h-4 w-4" /></span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-heading group-hover:text-primary">{c.name}</span>
                  <span className="block truncate text-xs text-muted">{c.sub}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
        <p className="text-sm font-extrabold uppercase tracking-wider text-heading">Free calculators</p>
        <ul className="mt-4 space-y-2">
          {blogSite.calculators.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary"><Calculator className="h-4 w-4" /></span>
                <span className="text-sm font-semibold text-heading group-hover:text-primary">{c.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {guides.length > 0 && (
        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-extrabold uppercase tracking-wider text-heading">Popular guides</p>
          <ul className="mt-3 divide-y divide-slate-100">
            {guides.map((p) => (
              <li key={p.slug}>
                <Link href={postUrl(p)} className="block py-3 text-sm font-semibold leading-snug text-heading hover:text-primary">{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}

// Calculators and city guides, shown under the guide lists.
export function BlogResources() {
  return (
    <section className="bg-slate-50 px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Plan your move</span>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Put the numbers to work</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {blogSite.calculators.map((c) => (
            <Link key={c.href} href={c.href} className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white"><Calculator className="h-5 w-5" /></span>
              <span className="mt-4 font-bold text-heading group-hover:text-primary">{c.title}</span>
              <span className="mt-1 line-clamp-2 text-sm leading-6 text-body">{c.description}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-bold text-primary">Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">City guides</span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Explore property by city</h2>
          </div>
          <Link href={blogSite.citiesHref} className="hidden shrink-0 items-center gap-1 text-sm font-bold text-primary hover:gap-2 sm:inline-flex">All cities <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {blogSite.cities.slice(0, 10).map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group flex h-full items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white"><MapPin className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-heading group-hover:text-primary">{c.name}</span>
                  <span className="block truncate text-xs text-muted">{c.sub}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href={blogSite.advisor[0].href} className="mt-12 flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-indigo-900 via-primary to-secondary p-6 text-white transition hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <span className="flex items-center gap-4">
            <span className="rounded-2xl bg-white/15 p-3"><Compass className="h-6 w-6" /></span>
            <span>
              <span className="block text-lg font-extrabold">Get step-by-step property advice</span>
              <span className="text-sm text-white/80">Free advisor guides for buying, selling, renting and investing.</span>
            </span>
          </span>
          <span className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Open the advisor <ArrowRight className="h-4 w-4" /></span>
        </Link>
      </div>
    </section>
  );
}

// Typography for article HTML (these sites have no typography plugin).
export const ARTICLE_CLASS =
  "text-[17px] leading-8 text-body [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-heading [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-heading [&_li]:mt-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p:first-child]:mt-0 [&_p:first-child]:text-lg [&_p:first-child]:text-heading [&_p]:mt-5 [&_strong]:text-heading [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_table]:mt-6 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:rounded-2xl [&_table]:border [&_table]:border-slate-200 [&_table]:text-left [&_table]:text-[15px] [&_th]:bg-slate-50 [&_th]:px-4 [&_th]:py-3 [&_th]:font-bold [&_th]:text-heading [&_td]:border-t [&_td]:border-slate-200 [&_td]:px-4 [&_td]:py-3";
