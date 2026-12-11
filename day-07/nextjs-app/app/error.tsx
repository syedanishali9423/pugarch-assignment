"use client";   // error boundaries must be client components
export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return <div><p style={{ color: "crimson" }}>{error.message}</p><button onClick={reset}>Try again</button></div>;
}
