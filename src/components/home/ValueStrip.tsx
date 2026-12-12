import { Armchair, Gem, Hammer, Ruler } from "lucide-react";
import type { Dictionary } from "@/locales/en";
import { Reveal } from "@/components/ui/Reveal";

export function ValueStrip({ dict }: { dict: Dictionary }) {
  const { values } = dict;
  const items = [
    { Icon: Gem, text: values.materials },
    { Icon: Armchair, text: values.design },
    { Icon: Hammer, text: values.craft },
    { Icon: Ruler, text: values.custom },
  ];

  return (
    <section aria-label={values.label} className="border-y border-stone bg-white">
      <ul className="mx-auto grid max-w-site grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-stone">
        {items.map(({ Icon, text }, index) => (
          <li key={text} className="px-4 py-5 sm:py-7 lg:py-9">
            <Reveal delay={index * 90} className="value-item flex h-full flex-col items-center justify-center gap-3 text-center text-sm font-medium text-charcoal sm:flex-row sm:gap-4">
              <Icon className="value-icon h-6 w-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden="true" />
              <span>{text}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
