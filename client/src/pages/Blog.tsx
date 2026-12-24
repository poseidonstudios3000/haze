import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { InquiryForm } from "@/components/InquiryForm";
import { SORTED_BLOG_POSTS, getBlogPost, type BlogPost } from "@/content/blog";

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PostMeta({ post }: { post: BlogPost }) {
  return (
    <p className="text-xs font-bold uppercase tracking-widest text-primary">
      {post.category} · {formatDate(post.date)}
    </p>
  );
}

function InquirySection() {
  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-3xl mx-auto text-center">
        <InquiryForm />
      </div>
    </section>
  );
}

export function BlogIndex() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
      <Navbar />

      <section className="container mx-auto px-4 pt-12 md:pt-20 pb-6 md:pb-10">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h1 className="text-4xl md:text-6xl font-black font-display uppercase tracking-tighter">
            The <span className="text-primary italic">Blog</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Wedding and event music advice from 16 years behind the decks, for
            couples and planners in Chicago, Dallas–Fort Worth and Denver.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto grid gap-6">
          {SORTED_BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-3xl border border-white/10 bg-zinc-900/50 p-6 md:p-8 space-y-3"
            >
              <PostMeta post={post} />
              <h2 className="text-2xl md:text-3xl font-black font-display tracking-tight">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-primary transition-colors"
                  data-testid={`link-blog-${post.slug}`}
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-muted-foreground leading-relaxed">{post.description}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4"
              >
                Read the post <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <InquirySection />
      <FooterCTA />
      <div className="h-16 md:h-24" />
    </div>
  );
}

export function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const post = params.slug ? getBlogPost(params.slug) : undefined;

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
        <Navbar />
        <section className="container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <h1 className="text-4xl md:text-5xl font-black font-display uppercase tracking-tighter">
              Post Not Found
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              That post does not exist, or it has moved. The rest of the blog is
              right here.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-5 py-2.5 text-sm font-bold hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to the blog
            </Link>
          </div>
        </section>
        <FooterCTA />
        <div className="h-16 md:h-24" />
      </div>
    );
  }

  const morePosts = SORTED_BLOG_POSTS.filter((entry) => entry.slug !== post.slug);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
      <Navbar />

      <article className="container mx-auto px-4 pt-12 md:pt-20 pb-4">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All posts
          </Link>

          <div className="mt-6 space-y-4">
            <PostMeta post={post} />
            <h1 className="text-3xl md:text-5xl font-black font-display tracking-tighter leading-tight">
              {post.title}
            </h1>
            <p className="text-sm text-muted-foreground">By DJ Miss Haze</p>
          </div>

          <div className="mt-8 space-y-5 text-base md:text-lg leading-relaxed text-foreground/90">
            {post.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {post.sections.map((section) => (
            <section key={section.heading} className="mt-10 space-y-4">
              <h2 className="text-2xl md:text-3xl font-black font-display tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base md:text-lg leading-relaxed text-foreground/90"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-base md:text-lg leading-relaxed text-foreground/90"
                    >
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      {morePosts.length > 0 && (
        <section className="container mx-auto px-4 py-10 md:py-14">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl md:text-2xl font-black font-display uppercase tracking-tighter">
              Keep Reading
            </h2>
            <div className="mt-5 grid gap-4">
              {morePosts.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/blog/${entry.slug}`}
                  className="block rounded-2xl border border-white/10 bg-zinc-900/50 p-5 space-y-1.5 hover:border-primary/50 transition-colors"
                >
                  <PostMeta post={entry} />
                  <span className="block text-lg font-black font-display tracking-tight">
                    {entry.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <InquirySection />
      <FooterCTA />
      <div className="h-16 md:h-24" />
    </div>
  );
}
