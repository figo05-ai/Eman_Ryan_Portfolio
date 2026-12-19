import type { ContactChannels } from "@/lib/content/schema";

export type ContactChannelId =
  | "email"
  | "phone"
  | "whatsapp"
  | "telegram"
  | "facebook"
  | "github"
  | "linkedin";

export type ContactChannel = {
  id: ContactChannelId;
  label: string;
  href: string;
  display?: string;
};

function normalizeTelegram(value: string) {
  if (/^https?:\/\//.test(value)) return value;
  return `https://t.me/${value.replace(/^@/, "")}`;
}

function normalizeWhatsApp(value: string) {
  return `https://wa.me/${value.replace(/[^\d]/g, "")}`;
}

export function getContactChannels(
  contact: ContactChannels,
): ContactChannel[] {
  const channels: ContactChannel[] = [];

  if (contact.email) {
    channels.push({
      id: "email",
      label: "Email",
      href: `mailto:${contact.email}`,
      display: contact.email,
    });
  }

  if (contact.phone) {
    channels.push({
      id: "phone",
      label: "Phone",
      href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
      display: contact.phone,
    });
  }

  if (contact.whatsapp) {
    channels.push({
      id: "whatsapp",
      label: "WhatsApp",
      href: normalizeWhatsApp(contact.whatsapp),
      display: "WhatsApp",
    });
  }

  if (contact.telegram) {
    channels.push({
      id: "telegram",
      label: "Telegram",
      href: normalizeTelegram(contact.telegram),
      display: contact.telegram.startsWith("http")
        ? "Telegram"
        : contact.telegram,
    });
  }

  if (contact.facebook) {
    channels.push({
      id: "facebook",
      label: "Facebook",
      href: contact.facebook,
      display: "Facebook",
    });
  }

  if (contact.github) {
    channels.push({
      id: "github",
      label: "GitHub",
      href: contact.github,
      display: contact.github.replace(/^https?:\/\/(www\.)?/, ""),
    });
  }

  if (contact.linkedin) {
    channels.push({
      id: "linkedin",
      label: "LinkedIn",
      href: contact.linkedin,
      display: contact.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    });
  }

  return channels;
}

export function getSocialLinks(contact: ContactChannels) {
  return getContactChannels(contact).filter((channel) =>
    ["github", "linkedin"].includes(channel.id),
  );
}

const socialProfileIds: ReadonlySet<ContactChannelId> = new Set([
  "github",
  "linkedin",
  "telegram",
  "facebook",
]);

export function isSocialProfileChannel(id: ContactChannelId) {
  return socialProfileIds.has(id);
}

// External profile links use rel="me" so identity signals are consistent
// across visible links and the JSON-LD sameAs list.
export function externalLinkRel(id: ContactChannelId) {
  return isSocialProfileChannel(id)
    ? "me noopener noreferrer"
    : "noopener noreferrer";
}

export function hasAnyContactChannel(contact: ContactChannels) {
  return getContactChannels(contact).length > 0;
}

export function isContactFormConfigured() {
  return Boolean(
    process.env.CONTACT_WEBHOOK_URL ||
      process.env.FIRESTORE_EMULATOR_HOST ||
      (process.env.FIREBASE_PROJECT_ID &&
        process.env.FIREBASE_CLIENT_EMAIL &&
        process.env.FIREBASE_PRIVATE_KEY),
  );
}
