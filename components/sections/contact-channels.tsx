import { Mail, Phone } from "lucide-react"

import { HexIcon } from "@/components/brand/hex-icon"
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { cn } from "@/lib/utils"
import { siteConfig, whatsappLink } from "@/lib/site-config"

const { phonePrimary, phoneSecondary, email } = siteConfig.contact

/**
 * Phone, WhatsApp and email as one list, for panels next to a form or a list of
 * questions. `names` adds the second number and says who answers each one.
 */
export function ContactChannels({
  message,
  names = false,
  className,
}: {
  /** Opening message for WhatsApp. */
  message: string
  names?: boolean
  className?: string
}) {
  const phones = names ? [phonePrimary, phoneSecondary] : [phonePrimary]
  const channels = [
    ...phones.map((phone) => ({
      icon: Phone,
      label: names ? `Phone · ${phone.contactName}` : "Phone",
      value: phone.display,
      href: `tel:${phone.e164}`,
    })),
    { icon: WhatsAppIcon, label: "WhatsApp", value: phonePrimary.display, href: whatsappLink(message), external: true },
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
  ]

  return (
    <ul className={cn("divide-y divide-border", className)}>
      {channels.map((channel) => (
        <li key={channel.href}>
          <a
            href={channel.href}
            {...("external" in channel ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex items-center gap-4 rounded-sm py-3"
          >
            <HexIcon icon={channel.icon} />
            <span className="min-w-0">
              <span className="block text-caption text-muted-foreground">{channel.label}</span>
              <span className="block break-words font-medium transition-colors group-hover:text-primary">{channel.value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
