import { ImageResponse } from "next/og"
import { getPostBySlug } from "@/lib/blog-data"

export const runtime = "edge"

export const alt = "Blog Post"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default async function Image({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  const title = post?.title || "Blog Post"
  const tags = post?.tags || []

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#141414",
          padding: "60px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top border accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            backgroundColor: "#f5f5f5",
          }}
        />

        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "40px",
          }}
        >
          <span
            style={{
              color: "#f5f5f5",
              fontSize: "24px",
              fontWeight: "bold",
              letterSpacing: "-0.05em",
            }}
          >
            ARDD.CLOUD
          </span>
          <span
            style={{
              color: "#a3a3a3",
              fontSize: "18px",
              fontWeight: "bold",
              letterSpacing: "0.1em",
            }}
          >
            BLOG
          </span>
        </div>

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
          }}
        >
          <h1
            style={{
              color: "#f5f5f5",
              fontSize: title.length > 40 ? "56px" : "72px",
              fontWeight: "bold",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              margin: 0,
              marginBottom: "32px",
              maxWidth: "900px",
            }}
          >
            {title}
          </h1>
          <div
            style={{
              display: "flex",
              gap: "12px",
            }}
          >
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "10px 16px",
                  border: "2px solid #f5f5f5",
                  color: "#f5f5f5",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                {tag.toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span
            style={{
              color: "#a3a3a3",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            ARDIAN • DEVSECOPS ENGINEER
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
