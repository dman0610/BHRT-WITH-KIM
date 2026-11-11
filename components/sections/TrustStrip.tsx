import { BadgeCheck, MapPin, Phone, Receipt } from "lucide-react";
import { OFFERINGS } from "@/lib/site";

/**
 * Slim proof strip under the hero. Replaces the full-width WorldLink Medical
 * band (2026-11-11); WorldLink now appears where it is explained — Meet Kim
 * and the /about credentials.
 *
 * Every item is a checkable fact from lib/site.ts: FNP-C board certification,
 * a statewide Utah licence (#308855-4405, public on Utah DOPL), the free
 * 15-minute call, and prices published on /services and /bhrt-cost-utah.
 */
const ITEMS = [
  { label: "Board-certified FNP-C", icon: BadgeCheck },
  { label: "Licensed statewide in Utah", icon: MapPin },
  { label: `Free ${OFFERINGS.freeConsult.durationMinutes}-minute call`, icon: Phone },
  { label: "Transparent pricing", icon: Receipt },
] as const;

export default function TrustStrip() {
  return (
    <section aria-label="Practice at a glance" className="border-y border-forest/10 bg-mint">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-x-4 gap-y-3 px-4 py-6 min-[480px]:grid-cols-2 sm:px-6 md:grid-cols-4 lg:px-8">
        {ITEMS.map(({ label, icon: ItemIcon }) => (
          <li key={label} className="flex items-center gap-3 text-base font-semibold text-ink">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
              <ItemIcon aria-hidden="true" className="size-5 text-forest" />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
