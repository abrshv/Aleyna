import { Armchair, Gem, Hammer, Ruler } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function ValueStrip({ dict }: { dict: Dictionary }) {
  const { values } = dict;
  const items = [
    { Icon: Gem, text: values.materials },
    { Icon: Hammer, text: values.craft },
    { Icon: Armchair, text: values.design },
    { Icon: Ruler, text: values.custom },
  ];
  return (
    <section aria-label={values.label} className="border-y border-stone bg-white">
      <ul className="mx-auto grid max-w-site grid-cols-2 gap-y-6 px-5 py-7 lg:grid-cols-4 lg:px-8">
        {items.map(({ Icon, text }) => (
          <li key={text} className="flex items-center justify-center gap-3 px-2 text-sm font-medium text-charcoal">
            <Icon className="h-5 w-5 shrink-0 text-walnut" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
