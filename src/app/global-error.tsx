"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#070709",
          color: "#EAE5E6",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>
          Something went wrong
        </h1>
        <p style={{ color: "#ABA3A9", maxWidth: "420px", marginBottom: "1.5rem" }}>
          The page ran into a temporary issue. Please try again.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            backgroundColor: "#800E20",
            color: "#EAE5E6",
            border: "1px solid #B5122B",
            padding: "10px 20px",
            borderRadius: "2px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Reload
        </button>
      </body>
    </html>
  );
}
