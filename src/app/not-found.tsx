import Link from "next/link";
import { IconArrowRight } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <div className="grid min-h-[100svh] place-items-center px-6">
      <div className="text-center">
        <div className="metallic-text font-display text-[clamp(6rem,18vw,14rem)] leading-none">
          404
        </div>
        <h1 className="mt-4 display-md">
          <span className="italic-accent">Out</span> of atmosphere.
        </h1>
        <p className="mx-auto mt-4 max-w-[40ch] text-sm leading-relaxed text-fog">
          The page you were looking for isn’t here. Let’s return you to
          something solid.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Home <IconArrowRight size={14} />
          </Link>
          <Link href="/collections/signature" className="btn btn-ghost">
            Explore
          </Link>
        </div>
      </div>
    </div>
  );
}
