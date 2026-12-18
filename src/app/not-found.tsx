import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/MotionPrimitives";

export default function NotFound() {
  return (
    <PageShell className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-xs text-[#999096]">
        &gt;_ pritam@portfolio:~$ exit 404
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold text-[#F0ECEB]">
        Quiet Mist — Route Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#ADB3BD]">
        The path you requested does not exist in this portfolio. Let&apos;s
        head back to steady ground.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-[2px] bg-[#F0ECEB] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#08080B] transition-colors hover:bg-[#B9233D] hover:text-[#F0ECEB]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </PageShell>
  );
}
