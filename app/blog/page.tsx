import Link from "next/link"
import { ArrowUpRight, ArrowLeft } from "lucide-react"
import { blogPosts } from "@/lib/blog-data"

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background pt-24">
      <div className="container mx-auto px-4 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold tracking-wider hover:line-through mb-8"
        >
          <ArrowLeft size={16} /> BACK
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">BLOG_</h1>
        <p className="text-muted-foreground mb-12 max-w-xl">
          Thoughts on DevSecOps, Web3 security, infrastructure, and everything in between.
        </p>

        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="border-2 border-foreground p-6 hover:bg-foreground hover:text-background transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                <span className="text-xs font-bold tracking-wider text-muted-foreground group-hover:text-background/70">
                  {post.date}
                </span>
                <div className="flex flex-wrap gap-2">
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
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-3">{post.title}</h2>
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
    </main>
  )
}
