export type FaqItem = { question: string; answer: string };

/**
 * Questions that open one at a time. The browser handles this because every
 * item shares a `name`, so no JavaScript is needed.
 */
export function Faq({ name, items }: { name: string; items: FaqItem[] }) {
  return (
    <div className="border-b-[1.5px] border-ink">
      {items.map((item, index) => (
        <details
          key={item.question}
          name={name}
          open={index === 0}
          className="group faq-item border-t border-line-strong first:border-t-[1.5px] first:border-ink"
        >
          <summary className="flex list-none items-center justify-between gap-6 py-[22px] text-lead leading-[1.35] font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              strokeWidth="2.5"
              aria-hidden="true"
              className="flex-none stroke-route transition-transform duration-350 ease-standard group-open:rotate-45"
            >
              <path d="M11 2v18M2 11h18" />
            </svg>
          </summary>
          <p className="pr-12 pb-6">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
