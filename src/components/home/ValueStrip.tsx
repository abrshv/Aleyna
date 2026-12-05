import { Armchair, Gem, Hammer, Ruler } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function ValueStrip({ dict }: { dict: Dictionary }) {
  const { values } = dict;
  const items = [
    { Icon: Gem, text: values.materials }, { Icon: Armchair, text: values.design },
    { Icon: Hammer, text: values.craft }, { Icon: Ruler, text: values.custom },
  ];
  return (
    <section aria-label={values.label} className="border-y border-stone bg-white">
      <ul className="mx-auto grid max-w-site grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-stone">
        {items.map(({ Icon, text }) => (
          <li key={text} className="flex flex-col items-center gap-3 px-4 py-7 text-center text-sm font-medium text-charcoal sm:flex-row sm:justify-center sm:gap-4 lg:py-9">
            <Icon className="h-6 w-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
