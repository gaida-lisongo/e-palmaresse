import Link from "next/link";
import { publicMenu } from "@/utils/menu";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

export function Navigation() {
  return (
    <nav className="hidden items-center gap-8 font-medium text-dark dark:text-white md:flex">
      {publicMenu.map((item) => (
        <div key={item.name} className="group relative py-4">
          {item.path ? (
            <Link href={item.path} className="transition hover:text-primary">
              {item.name}
            </Link>
          ) : (
            <button className="flex items-center gap-1 transition hover:text-primary">
              {item.name}
              <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
          )}

          {item.children && (
            <div className="invisible absolute left-0 top-full w-56 origin-top scale-95 rounded-xl border border-stroke bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:scale-100 group-hover:opacity-100 dark:border-dark-3 dark:bg-dark-2">
              {item.children.map((sub) => (
                <Link
                  key={sub.name}
                  href={sub.path}
                  className="block rounded-lg px-4 py-2 text-sm hover:bg-gray-2 dark:hover:bg-dark-3"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
