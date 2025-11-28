import { ImageResponse } from "next/og"

export const runtime = "edge"

export const alt = "Ardian | DevSecOps Engineer"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default async function Image() {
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
          <p
            style={{
              color: "#a3a3a3",
              fontSize: "18px",
              fontWeight: "bold",
              letterSpacing: "0.2em",
              marginBottom: "16px",
            }}
          >
            DEVSECOPS ENGINEER
          </p>
          <h1
            style={{
              color: "#f5f5f5",
              fontSize: "120px",
              fontWeight: "bold",
              letterSpacing: "-0.05em",
              lineHeight: 0.9,
              margin: 0,
              marginBottom: "32px",
            }}
          >
            ARDIAN
          </h1>
          <div
            style={{
              display: "flex",
              gap: "16px",
            }}
          >
            <span
              style={{
                padding: "12px 20px",
                border: "3px solid #f5f5f5",
                color: "#f5f5f5",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              8+ YEARS EXP
            </span>
            <span
              style={{
                padding: "12px 20px",
                border: "3px solid #f5f5f5",
                color: "#f5f5f5",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              WEB3 4+ YEARS
            </span>
            <span
              style={{
                padding: "12px 20px",
                backgroundColor: "#f5f5f5",
                color: "#141414",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              SECURITY
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
