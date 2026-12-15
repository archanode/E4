import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'

// Rendered for unknown paths and unknown course ids.
// Prerendered to dist/404.html, which Netlify serves with status 404.
export default function NotFound() {
  return (
    <div>
      <PageHero label="Error 404" title="Page Not Found">
        The page you are looking for does not exist or has moved.
      </PageHero>
      <section className="pt-4 pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn-primary">Home</Link>
            <Link to="/courses" className="btn-outline">Courses</Link>
            <Link to="/contact" className="btn-outline">Contact</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
