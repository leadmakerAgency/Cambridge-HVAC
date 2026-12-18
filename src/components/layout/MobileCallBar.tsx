import Link from "next/link";

/**
 * PDR §6 section 12, conversion point 2. A persistent quote bar on small
 * screens, hidden from 768px up where the header already carries the button.
 */
export function MobileCallBar() {
  return (
    <div className="on-navy fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-deep md:hidden">
      <Link
        href="/get-a-quote"
        className="flex h-14 items-center justify-center bg-plum text-[0.95rem] font-semibold text-white transition-colors hover:bg-plum-deep"
      >
        Get a quote
      </Link>
    </div>
  );
}
