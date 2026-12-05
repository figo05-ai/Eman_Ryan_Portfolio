"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          minHeight: "100dvh",
          margin: 0,
          background: "#FAF9F6",
          color: "#202747",
          fontFamily: "system-ui, sans-serif",
          display: "grid",
          placeItems: "center",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: "560px" }}>
          <p
            style={{
              color: "#59607A",
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Something went wrong
          </p>
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              marginTop: "16px",
            }}
          >
            The site could not finish loading.
          </h1>
          <p style={{ color: "#59607A", lineHeight: 1.7, marginTop: "16px" }}>
            Try again. If the problem persists, the contact route will be
            available once the site recovers.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "24px",
              minHeight: "44px",
              border: 0,
              borderRadius: "999px",
              background: "#4355BA",
              color: "#fff",
              padding: "0 20px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
          {error.digest ? (
            <p style={{ color: "#59607A", fontSize: "12px", marginTop: "24px" }}>
              Reference: {error.digest}
            </p>
          ) : null}
        </main>
      </body>
    </html>
  );
}
