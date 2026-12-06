import Link from "next/link";
import { FiLock } from "react-icons/fi";
import type { Dictionary } from "@/i18n/dictionary-type";
import { EmptyState, buttonClass } from "./ui";

// Shown when a signed-in user opens an admin page their permissions don't cover.
const Forbidden = ({ t, backHref }: { t: Dictionary["admin"]["forbidden"]; backHref: string }) => (
  <div className="px-5 py-16">
    <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white shadow-sm">
      <EmptyState
        icon={<FiLock size={22} />}
        title={t.title}
        body={t.body}
        action={
          <Link href={backHref} className={buttonClass.secondary}>
            {t.back}
          </Link>
        }
      />
    </div>
  </div>
);

export default Forbidden;
