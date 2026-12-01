import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[58vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow text-oxblood">404</p>
      <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.6rem)] text-ink">
        This piece has moved on.
      </h1>
      <p className="mt-3 max-w-sm text-sm text-stone">
        The page you were looking for isn&apos;t here. Let&apos;s find something better.
      </p>
      <Button asChild className="mt-7">
        <Link href="/collections/new-arrivals">Shop new arrivals</Link>
      </Button>
    </section>
  );
}
