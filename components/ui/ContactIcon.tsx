import { Mail, Phone } from "lucide-react";
import type { ContactChannelId } from "@/lib/contact";
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";

export function ContactIcon({
  id,
  className,
}: {
  id: ContactChannelId;
  className?: string;
}) {
  const classes = className ?? "size-5";

  switch (id) {
    case "email":
      return <Mail className={classes} aria-hidden="true" />;
    case "phone":
      return <Phone className={classes} aria-hidden="true" />;
    case "whatsapp":
      return <WhatsAppIcon className={classes} />;
    case "telegram":
      return <TelegramIcon className={classes} />;
    case "facebook":
      return <FacebookIcon className={classes} />;
    case "github":
      return <GithubIcon className={classes} />;
    case "linkedin":
      return <LinkedinIcon className={classes} />;
  }
}
