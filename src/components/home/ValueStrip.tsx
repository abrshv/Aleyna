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
    <section aria-label={values.label} className="border-y border-stone bg-ivory">
      <ul className="mx-auto grid max-w-site grid-cols-2 gap-2 px-4 py-3 sm:gap-3 sm:px-5 sm:py-4 lg:grid-cols-4 lg:gap-4 lg:px-8 lg:py-4">
        {items.map(({ Icon, text }, index) => (
          <li key={text} className="min-w-0">
            <Reveal delay={index * 90} className="h-full">
              <div className="value-item group flex min-h-[58px] h-full items-center justify-center gap-2 rounded-md border border-stone/80 bg-white px-3 py-2 text-center text-xs font-medium text-charcoal sm:min-h-[62px] sm:gap-3 sm:px-4 sm:text-sm">
                <Icon className="value-icon h-5 w-5 shrink-0 text-brand" strokeWidth={1.7} aria-hidden="true" />
                <span>{text}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
