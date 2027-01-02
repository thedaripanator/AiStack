"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          backgroundColor: "#0a0a0a",
          color: "#f5f5f5",
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: "560px", textAlign: "center" }}>
          <p
            style={{
              fontFamily: "monospace",
              fontSize: "14px",
              color: "#a3a3a3",
              margin: 0,
            }}
          >
            Error
          </p>
          <h1
            style={{
              marginTop: "8px",
              fontSize: "30px",
              fontWeight: 900,
              letterSpacing: "-0.025em",
            }}
          >
            Something went wrong
          </h1>
          <p style={{ marginTop: "8px", color: "#d4d4d4", lineHeight: 1.5 }}>
            An unexpected error occurred while loading the application. Please
            try again, or head back home.
          </p>
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                display: "inline-flex",
                height: "40px",
                cursor: "pointer",
                alignItems: "center",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#2563eb",
                padding: "0 16px",
                fontSize: "14px",
                fontWeight: 600,
                color: "#ffffff",
              }}
            >
              Try again
            </button>
            <a
              href="/"
              style={{
                display: "inline-flex",
                height: "40px",
                alignItems: "center",
                borderRadius: "8px",
                border: "1px solid #404040",
                backgroundColor: "#171717",
                padding: "0 16px",
                fontSize: "14px",
                fontWeight: 600,
                color: "#f5f5f5",
                textDecoration: "none",
              }}
            >
              Back home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
