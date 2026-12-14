import { Button, Container } from "@/components/ui";
import { cta } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="bg-navy pb-32 pt-44 text-white">
            <Container className="">
        <p className="font-display text-sm text-yellow">Error 404</p>
        <h1 className="mt-4 max-w-[16ch] text-5xl font-bold leading-[1.02] sm:text-7xl">This page took a wrong turn.</h1>
        <p className="mt-6 max-w-lg text-lg text-white/70">The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get your growth back on track.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href={cta.primary.href} variant="outline-light">
            {cta.primary.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
