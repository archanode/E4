# E4 Chess Academy — teal redesign (branch `redesign/teal-homepage`)

Implements the "Website Redesign & Implementation Brief" (Dec 2026) across every routed page.
Nothing in forms, routing, SEO/prerender, analytics or data was changed in behaviour — only presentation.

## Palette (Tailwind tokens in `src/index.css` @theme)
| Token | Hex | Use |
|---|---|---|
| `e4-teal` | #00858C | Signature teal, hero gradients |
| `e4-deep-teal` | #005B63 | Cards, gradient mid-tone |
| `e4-ocean` | #00383F | Deep backgrounds, text on gold |
| `e4-turquoise` | #009DA8 | Highlights |
| `e4-gold` | #DFC080 | Champagne gold: CTAs, accents, rules |
| `e4-ivory` | #F8F3E9 | Headings and body text |
| `e4-black` | #111619 | Glossy black |

The legacy `gold-*` and `dark-*` scales are remapped to champagne and ocean tones, so older
class names automatically render in the new palette.

## Shared building blocks
- `.btn-primary` (gold pill) / `.btn-outline` (gold-outline pill)
- `.card-luxury` (teal card with gold border), `.input-luxury`, `.field-label`, `.chip`/`.chip-active`, `.choice`/`.choice-active`, `.page-teal`
- `src/components/ui/PageHero.tsx`: teal header and gold wave used on every inner page
- `src/components/ui/Icon.tsx`: line icon set (`Icon`, `IconBadge`, `Diamond`, `Star`), replacing emoji
- `src/components/home/Hero.tsx`: approved homepage hero (logo top-left, knight scene, four benefits, gold wave)
- `src/assets/brand/e4-logo.webp`: the official logo with only its background removed (not redrawn)

## Responsive
Checked at 360, 390, 768, 820, 1024, 1180 and 1440 px with no horizontal overflow on any route.
The hero image stacks below the copy under 1024 px, and the program filter chips scroll sideways on phones.

## Open items (need the owner's decision)
1. **Events** nav item: there is no Events page. `Tournaments.tsx` exists but isn't routed and holds sample data, so Events is left out of the nav for now.
2. **Hero knight image** (`src/assets/brand/hero-knight.webp`) is cropped from the mockup (951×600). Swap in a high-res render when available.
3. The Student Portal's "Tournament Entry" quick action links to `/tournaments`, which 404s.
4. Sign In and Student Portal are still the existing static mock (no real auth was added or removed).

## Deploying
1. `npm ci && npm run build`. Prerender must pass (it validates meta descriptions).
2. Review a Netlify deploy preview of this branch.
3. Merge into `master` and push. Netlify builds production from `master`.
