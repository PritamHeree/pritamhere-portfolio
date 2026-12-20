"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center">
      <p className="font-mono text-xs tracking-[0.26em] text-[#D32943] uppercase">
        Temporary Interrupt
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#EAE5E6] sm:text-4xl">
        Something went wrong loading this view.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#ABA3A9]">
        This can happen briefly inside in-app browsers. Try reloading the
        page or returning to the home screen.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-[2px] border border-[#B5122B] bg-[#3D1019] px-6 py-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#EAE5E6] uppercase transition hover:bg-[#B5122B]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-[2px] border border-[rgba(216,210,211,0.28)] px-6 py-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#D8D2D3] uppercase transition hover:border-[#EAE5E6] hover:text-[#EAE5E6]"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
