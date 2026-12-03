import Link from "next/link";
import { itemsForDelivery } from "@/content/gallery";
import type { Delivery } from "@/content/types";
import { formatDate } from "@/lib/format";

const statusLabel = {
  concluida: "Concluída",
  integrada: "Integrada",
  "em-desenvolvimento": "Em desenvolvimento",
  planejada: "Em preparação",
  experimental: "Experimental",
} as const;

type DeliveryCardProps = {
  delivery: Delivery;
  compact?: boolean;
};

export function DeliveryCard({ delivery, compact = false }: DeliveryCardProps) {
  return (
    <article
      id={delivery.id}
      className="scroll-mt-28 border border-gold/20 bg-arcane/35 p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-display text-sm tracking-[0.18em] text-gold">
          Entrega {delivery.number}
        </p>
        <span className={`status status-${delivery.status}`}>{statusLabel[delivery.status]}</span>
        <time className="text-xs tracking-wide text-parchment/55 uppercase" dateTime={delivery.date ?? undefined}>
          {delivery.date ? formatDate(delivery.date) : "Sem data de conclusão"}
        </time>
      </div>
      <h3 className="font-display mt-4 text-2xl text-parchment sm:text-3xl">{delivery.name}</h3>
      <p className="mt-4 leading-relaxed text-parchment/78">
        {compact ? delivery.summary : delivery.description}
      </p>
      {compact ? null : (
        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-parchment/75">
          {delivery.highlights.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {itemsForDelivery(delivery.id).length > 0 ? (
        <Link
          href={`/galeria#${delivery.id}`}
          className="mt-6 inline-flex text-sm text-gold underline decoration-gold/30 underline-offset-4 hover:decoration-gold"
        >
          Ver na galeria
        </Link>
      ) : null}
    </article>
  );
}
