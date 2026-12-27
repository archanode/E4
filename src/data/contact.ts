// Contact details shown in the footer. JSON-LD reads the same values so the
// structured data always matches what visitors see.

export const CONTACT_EMAIL = 'support@e4chess.academy'
export const CONTACT_PHONE_DISPLAY = '+356 99672410'
export const CONTACT_PHONE_TEL = '+35699672410'

// The seller's details, which consumer law requires on the terms and the purchase email.
export const LEGAL_NAME = 'Elena Ghitza'
export const POSTAL_ADDRESS = "Viewpoint Apartments 156, Andre Maurois Street, St Julian's STJ 1575, Malta"
export const VAT_NUMBER = '3070-0515'

export interface SocialLink {
  label: string
  href: string
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'facebook', href: 'https://www.facebook.com/profile.php?id=61582035812016' },
  { label: 'instagram', href: 'https://www.instagram.com/elenaghitza_chess/' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/elena-ghitza-483880106/' },
]
