import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { blogPosts } from "@/lib/blog-data"

export function BlogSection() {
  return (
    <section id="blog" className="py-16 md:py-24 border-b-4 border-foreground">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">BLOG_</h2>
          <Link
            href="/blog"
            className="text-sm font-bold tracking-wider hover:line-through transition-all flex items-center gap-1"
          >
            VIEW ALL <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {blogPosts.slice(0, 4).map((post, index) => (
            <article
              key={post.id}
              className={`border-2 border-foreground p-6 hover:bg-foreground hover:text-background transition-all group ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs font-bold tracking-wider text-muted-foreground group-hover:text-background/70">
                  {post.date}
                </span>
                <div className="flex gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-bold px-2 py-1 border border-foreground group-hover:border-background"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-3">{post.title}</h3>
              <p className="text-muted-foreground group-hover:text-background/70 mb-4">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 text-sm font-bold tracking-wider hover:line-through"
              >
                READ MORE <ArrowUpRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
