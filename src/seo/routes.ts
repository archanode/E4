// The ONE list of prerendered routes. The prerender script renders each entry
// to static HTML and builds sitemap.xml from the entries with sitemap: true.
import { courses, type Course } from '../data/courses'
import { PAYMENTS_ENABLED } from '../lib/checkout'
import { courseJsonLd, organizationJsonLd } from './structuredData'

export interface RouteMeta {
  path: string
  /** Full <title>. Every page except home ends with " | E4 Chess Academy". */
  title: string
  /** 140 to 160 characters, enforced by the prerender script. */
  description: string
  ogType: 'website' | 'article'
  /** Public pages go into the sitemap; noindex pages never do. */
  sitemap: boolean
  noindex?: boolean
  /** JSON-LD objects rendered as <script type="application/ld+json">. */
  jsonLd?: object[]
}

const SUFFIX = ' | E4 Chess Academy'

const courseDescriptions: Record<string, string> = {
  'chess-foundations':
    'Beginners chess course for ages 6+: 12 lessons over 3 months covering rules, checkmate patterns, opening principles and basic tactics. €250, online or offline.',
  'intermediate-tactics':
    'Intermediate chess course for ages 8+: 24 lessons over 6 months on openings, tactics, calculation, pawn structures, endgames. €460, save 8%. Online or offline.',
  'advanced-strategy':
    'Advanced chess course for ages 10+: 36 lessons over 9 months on deep calculation, positional play, endgames and tournament preparation. €675, save 10%.',
}

function courseRoute(course: Course): RouteMeta {
  return {
    path: `/courses/${course.id}`,
    title: `${course.level} Chess Course${SUFFIX}`,
    description: courseDescriptions[course.id],
    ogType: 'website',
    sitemap: true,
    jsonLd: [courseJsonLd(course)],
  }
}

/** Published together with the payment step. */
const salesRoutes: RouteMeta[] = [
  {
    path: '/terms',
    title: `Terms of Service${SUFFIX}`,
    description:
      'The terms for buying chess courses and private lessons from E4 Chess Academy: who can enrol, what is included, prices, lesson changes and your rights.',
    ogType: 'website',
    sitemap: true,
  },
  {
    path: '/refunds',
    title: `Refund Policy${SUFFIX}`,
    description:
      'How to cancel a course or private lessons bought from E4 Chess Academy: your 14 days to change your mind, how refunds are paid and what happens afterwards.',
    ogType: 'website',
    sitemap: true,
  },
  {
    path: '/withdraw',
    title: `Withdraw From Your Contract${SUFFIX}`,
    description:
      'Changed your mind about a chess course or private lessons? Withdraw online within 14 days of buying from E4 Chess Academy and get a receipt by email.',
    ogType: 'website',
    sitemap: false,
    noindex: true,
  },
]

export const routes: RouteMeta[] = [
  {
    path: '/',
    title: 'E4 Chess Academy | Premium Chess Lessons and Courses in Malta',
    description:
      'E4 Chess Academy offers premium chess education in Malta and online: structured courses and private lessons for every level, from first moves to tournaments.',
    ogType: 'website',
    sitemap: true,
    jsonLd: [organizationJsonLd()],
  },
  {
    path: '/about',
    title: `About Us and Founder Elena Ghitza${SUFFIX}`,
    description:
      'Meet Elena Ghitza, FIDE Lead School Instructor, National Arbiter and founder of E4 Chess Academy, who represented Malta at two Chess Olympiads.',
    ogType: 'website',
    sitemap: true,
  },
  {
    path: '/courses',
    title: `Chess Courses for Beginner, Intermediate and Advanced Players${SUFFIX}`,
    description:
      'Structured chess courses for beginner, intermediate and advanced players, online or in person. From first moves to tournament play, starting at €250.',
    ogType: 'website',
    sitemap: true,
  },
  ...courses.map(courseRoute),
  {
    path: '/coaching',
    title: `Private Chess Lessons${SUFFIX}`,
    description:
      'Private chess lessons online or in person, tailored to your level and goals. 30-minute trial €20, single lessons €35, or 4 lessons for €120 (save 14%).',
    ogType: 'website',
    sitemap: true,
  },
  {
    path: '/schedule',
    title: `Weekly Chess Class Schedule${SUFFIX}`,
    description:
      'Weekly chess class timetable at E4 Chess Academy: beginner groups, tactics workshops, endgame masterclasses and advanced strategy, online and in person.',
    ogType: 'website',
    sitemap: true,
  },
  {
    path: '/events',
    title: `Chess Tournaments and Events${SUFFIX}`,
    description:
      'Chess tournaments, blitz nights, workshops and summer camps from E4 Chess Academy, in Malta and online. Dates coming soon; register your interest today.',
    ogType: 'website',
    sitemap: true,
  },
  {
    path: '/contact',
    title: `Contact Us${SUFFIX}`,
    description:
      'Contact E4 Chess Academy by phone, email or the contact form to ask a question, enrol in a course or book private chess lessons. We reply within 24 hours.',
    ogType: 'website',
    sitemap: true,
  },
  {
    path: '/privacy',
    title: `Privacy Policy${SUFFIX}`,
    description:
      'How E4 Chess Academy collects, uses and protects your personal data: website hosting, contact and enrolment forms, analytics with consent, and your GDPR rights.',
    ogType: 'website',
    sitemap: true,
  },
  {
    path: '/cookies',
    title: `Cookie Policy${SUFFIX}`,
    description:
      'Which cookies E4 Chess Academy uses, why Google Analytics cookies are set only after you accept, how long they last and how to change your cookie settings.',
    ogType: 'website',
    sitemap: true,
  },
  ...(PAYMENTS_ENABLED ? salesRoutes : []),
  {
    path: '/login',
    title: `Sign In${SUFFIX}`,
    description:
      'Sign in to the E4 Chess Academy student portal to access your lessons, progress and account. New students can create an account and enrol in a chess course.',
    ogType: 'website',
    sitemap: false,
    noindex: true,
  },
  {
    path: '/register',
    title: `Create Your Account${SUFFIX}`,
    description:
      'Create your E4 Chess Academy account in three steps: share your details, tell us your chess level and goals, and choose the plan that suits your training.',
    ogType: 'website',
    sitemap: false,
    noindex: true,
  },
  {
    path: '/portal',
    title: `Student Dashboard${SUFFIX}`,
    description:
      'The E4 Chess Academy student dashboard, where enrolled students can follow their lessons, track progress and manage their chess training in one place.',
    ogType: 'website',
    sitemap: false,
    noindex: true,
  },
]

/** Served as dist/404.html for every unknown path. */
export const notFoundRoute: RouteMeta = {
  path: '/404',
  title: `Page Not Found${SUFFIX}`,
  description:
    'The page you were looking for could not be found on the E4 Chess Academy website. Return to the home page, browse our chess courses or contact us for help.',
  ogType: 'website',
  sitemap: false,
  noindex: true,
}

export function findRouteMeta(path: string): RouteMeta {
  return routes.find((r) => r.path === path) ?? notFoundRoute
}
