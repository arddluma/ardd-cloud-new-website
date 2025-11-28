import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getPostBySlug, getAllPosts } from "@/lib/blog-data"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {
      title: "Post Not Found | ARDD.CLOUD",
    }
  }

  return {
    title: `${post.title} | ARDD.CLOUD`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      siteName: "ARDD.CLOUD",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  }
}

export function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

const posts: Record<string, { title: string; date: string; tags: string[]; content: string }> = {
  "securing-smart-contracts": {
    title: "Securing Smart Contracts: A DevSecOps Approach",
    date: "2025-11-15",
    tags: ["Web3", "Security", "DevOps"],
    content: `
Smart contract security isn't just about auditing code before deployment—it's about building security into every stage of your development lifecycle.

## The Problem

Most Web3 projects treat security as an afterthought. They build, deploy, and then scramble to get an audit. This approach is fundamentally flawed.

## A Better Approach

Integrate security testing into your CI/CD pipeline:

1. **Static Analysis** - Use tools like Slither and Mythril in your pre-commit hooks
2. **Unit Testing** - Write comprehensive tests that cover edge cases
3. **Fuzzing** - Implement property-based testing with tools like Echidna
4. **Formal Verification** - For critical contracts, invest in formal verification

## Implementation

\`\`\`yaml
# Example GitHub Action for smart contract security
name: Security Checks
on: [push, pull_request]
jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Slither
        uses: crytic/slither-action@v0.3.0
      - name: Run Mythril
        run: myth analyze contracts/*.sol
\`\`\`

## Conclusion

Security is not a destination—it's a continuous process. By integrating security into your DevOps workflow, you catch vulnerabilities early and ship more secure code.
    `,
  },
  "zero-trust-aws": {
    title: "Building Zero-Trust Infrastructure on AWS",
    date: "2025-10-28",
    tags: ["AWS", "Security", "IaC"],
    content: `
Zero-trust architecture assumes no implicit trust. Every request must be verified, regardless of where it comes from.

## Core Principles

1. **Verify Explicitly** - Always authenticate and authorize based on all available data points
2. **Least Privilege Access** - Limit user access with just-in-time and just-enough-access
3. **Assume Breach** - Minimize blast radius and segment access

## AWS Implementation

Use these AWS services to build zero-trust infrastructure:

- **AWS IAM Identity Center** for centralized identity management
- **AWS Organizations** for account isolation
- **AWS PrivateLink** for private connectivity
- **AWS Network Firewall** for traffic inspection

## Infrastructure as Code

Always define your infrastructure as code. This ensures consistency and enables version control for your security policies.

\`\`\`hcl
# Example Terraform for VPC with zero-trust principles
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true
}

resource "aws_flow_log" "main" {
  vpc_id          = aws_vpc.main.id
  traffic_type    = "ALL"
  iam_role_arn    = aws_iam_role.flow_log.arn
  log_destination = aws_cloudwatch_log_group.flow_log.arn
}
\`\`\`

Zero-trust is not a product you buy—it's an architecture you build.
    `,
  },
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background pt-24">
      <article className="container mx-auto px-4 py-12 max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-bold tracking-wider hover:line-through mb-8"
        >
          <ArrowLeft size={16} /> BACK TO BLOG
        </Link>

        <header className="mb-12 pb-8 border-b-2 border-foreground">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <time className="text-xs font-bold tracking-wider text-muted-foreground">{post.date}</time>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs font-bold px-2 py-1 border border-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter">{post.title}</h1>
        </header>

        <div className="prose prose-invert prose-lg max-w-none">
          {post.content.split("\n\n").map((paragraph, index) => {
            if (paragraph.startsWith("## ")) {
              return (
                <h2 key={index} className="text-2xl font-bold tracking-tight mt-8 mb-4">
                  {paragraph.replace("## ", "")}
                </h2>
              )
            }
            if (paragraph.startsWith("```")) {
              const codeContent = paragraph.replace(/```\w*\n?/g, "")
              return (
                <pre key={index} className="bg-secondary p-4 overflow-x-auto text-sm border-2 border-foreground my-6">
                  <code>{codeContent}</code>
                </pre>
              )
            }
            if (paragraph.startsWith("1. ") || paragraph.startsWith("- ")) {
              const items = paragraph.split("\n").filter(Boolean)
              const isOrdered = paragraph.startsWith("1. ")
              const ListTag = isOrdered ? "ol" : "ul"
              return (
                <ListTag
                  key={index}
                  className={`my-4 space-y-2 ${isOrdered ? "list-decimal" : "list-disc"} list-inside`}
                >
                  {items.map((item, i) => (
                    <li key={i} className="text-muted-foreground">
                      {item.replace(/^[\d-]+\.\s|-\s/, "")}
                    </li>
                  ))}
                </ListTag>
              )
            }
            return (
              <p key={index} className="text-muted-foreground leading-relaxed my-4">
                {paragraph}
              </p>
            )
          })}
        </div>
      </article>
    </main>
  )
}
