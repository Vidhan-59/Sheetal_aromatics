import { Plus } from "lucide-react"

import { CasText } from "@/components/product/cas-text"
import type { Faq } from "@/lib/content/faqs"

/**
 * Native <details> disclosure: keyboard accessible, works without JavaScript,
 * and the answer text is in the DOM for crawlers whether or not it is open. It
 * opens smoothly in browsers that can animate it and instantly in the rest.
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((faq) => (
        <details key={faq.question} className="accordion group">
          <summary>
            <span>
              <CasText>{faq.question}</CasText>
            </span>
            <Plus
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-6 pr-11 text-body text-muted-foreground">
            <CasText>{faq.answer}</CasText>
          </p>
        </details>
      ))}
    </div>
  )
}
