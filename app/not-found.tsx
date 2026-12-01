import Link from "next/link";
import { RisingBars } from "@/components/brand/RisingBars";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[70vh] items-center gap-12 py-20 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <p className="font-mono text-sm text-muted">404 · page not found</p>
        <h1 className="display mt-6 text-display-xl">
          Wrong
          <br />
          turn.
        </h1>
        <p className="mt-8 max-w-md text-lede text-off-white/80">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Link href="/enquire" className="inline-flex min-h-12 items-center px-2 font-semibold underline underline-offset-4">
            Start your enquiry
          </Link>
        </div>
      </div>
      <div className="hidden h-64 lg:col-span-3 lg:col-start-10 lg:block">
        <RisingBars count={3} tone="off-white" />
      </div>
    </section>
  );
}
