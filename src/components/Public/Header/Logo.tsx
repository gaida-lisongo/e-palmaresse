import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2">
      <span className="text-xl font-black text-dark dark:text-white">
        ELMESA
        <span className="text-primary transition-colors group-hover:text-dark dark:group-hover:text-white">
          CD
        </span>
      </span>
    </Link>
  );
}
