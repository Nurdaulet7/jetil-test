export type NavLinkItem = { label: string; to: string; external?: boolean }
export type NavSection = { id: string; title: string; links: NavLinkItem[] }

export type ContactItem =
  | { type: "address"; text: string }
  | { type: "site"; label: string; href: string }
  | { type: "phone"; label: string; tel: string }

export type SocialLink = { id: "tiktok" | "youtube" | "instagram"; href: string; label: string }
