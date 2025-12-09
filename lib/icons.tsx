import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaYoutube,
  FaTiktok,
  FaDiscord,
  FaTwitch,
  FaSpotify,
  FaMedium,
  FaDribbble,
  FaBehance,
  FaProductHunt,
  FaReddit,
  FaPinterest,
  FaSnapchat,
  FaTelegram,
  FaWhatsapp,
  FaSlack,
  FaLink,
  FaGlobe,
  FaEnvelope,
  FaPhone,
  FaCalendar,
  FaShoppingCart,
  FaAmazon,
  FaApple,
  FaAndroid,
  FaPaypal,
  FaStripe,
} from 'react-icons/fa'

import {
  SiX,
  SiThreads,
  SiSubstack,
  SiNotion,
  SiFigma,
  SiLinktree,
  SiPatreon,
  SiKofi,
  SiBuymeacoffee,
  SiGumroad,
  SiEtsy,
  SiShopify,
} from 'react-icons/si'

import { BiLogoGmail } from 'react-icons/bi'

export const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  // Social Media
  facebook: FaFacebook,
  twitter: FaTwitter,
  x: SiX,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  github: FaGithub,
  youtube: FaYoutube,
  tiktok: FaTiktok,
  discord: FaDiscord,
  twitch: FaTwitch,
  spotify: FaSpotify,
  threads: SiThreads,
  snapchat: FaSnapchat,
  pinterest: FaPinterest,
  reddit: FaReddit,
  telegram: FaTelegram,
  whatsapp: FaWhatsapp,
  slack: FaSlack,

  // Professional
  medium: FaMedium,
  substack: SiSubstack,
  dribbble: FaDribbble,
  behance: FaBehance,
  producthunt: FaProductHunt,
  figma: SiFigma,
  notion: SiNotion,

  // Commerce
  linktree: SiLinktree,
  patreon: SiPatreon,
  kofi: SiKofi,
  buymeacoffee: SiBuymeacoffee,
  gumroad: SiGumroad,
  etsy: SiEtsy,
  shopify: SiShopify,
  amazon: FaAmazon,
  paypal: FaPaypal,
  stripe: FaStripe,
  shop: FaShoppingCart,

  // Generic
  website: FaGlobe,
  link: FaLink,
  email: FaEnvelope,
  gmail: BiLogoGmail,
  phone: FaPhone,
  calendar: FaCalendar,
  apple: FaApple,
  android: FaAndroid,
}

export function getIcon(iconName: string | null): React.ComponentType<{ className?: string }> | null {
  if (!iconName) return null
  const normalizedName = iconName.toLowerCase().trim()
  return iconMap[normalizedName] || null
}

export const iconOptions = Object.keys(iconMap).sort()
