import type { Delivery } from "@/content/types";
import { DeliveryCard } from "./DeliveryCard";

type TimelineProps = {
  deliveries: Delivery[];
};

export function Timeline({ deliveries }: TimelineProps) {
  return (
    <ol className="relative space-y-8 border-l border-gold/30 pl-6 sm:pl-10">
      {deliveries.map((delivery) => (
        <li key={delivery.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-8 -left-[1.95rem] size-3 rounded-full border border-gold bg-ink sm:-left-[2.95rem]"
          />
          <DeliveryCard delivery={delivery} />
        </li>
      ))}
    </ol>
  );
}
