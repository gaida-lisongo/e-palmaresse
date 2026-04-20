import { UserIcon, UserCircleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

interface ActionsProps {
  session: any;
  onOpenLogin: () => void;
  onOpenAccount: () => void;
}

export function Actions({ session, onOpenLogin, onOpenAccount }: ActionsProps) {
  if (session) {
    return (
      <button
        onClick={onOpenAccount}
        className="flex items-center gap-3 rounded-full border border-stroke bg-gray-2 p-1 pr-4 transition hover:border-primary dark:border-dark-3 dark:bg-dark"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-sm">
          <UserCircleIcon className="h-6 w-6" />
        </div>
        <div className="text-left">
          <p className="text-[10px] font-black uppercase leading-none text-dark dark:text-white">
            {session.etablissement.slug}
          </p>
          <p className="text-[9px] font-bold uppercase tracking-tighter text-dark-5">
            Opérateur
          </p>
        </div>
      </button>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={onOpenLogin}
        className="flex items-center gap-2 font-bold text-dark hover:text-primary dark:text-white"
      >
        <UserIcon className="h-5 w-5" />
        <span className="hidden lg:inline">Espace COGE</span>
      </button>
      <Link
        href="/inscription"
        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:scale-105 active:scale-95"
      >
        Rejoindre
      </Link>
    </div>
  );
}
