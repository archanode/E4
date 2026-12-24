import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { logout } from '@netlify/identity'
import LessonList from '../components/portal/LessonList'
import MyCourses from '../components/portal/MyCourses'
import QuickActions from '../components/portal/QuickActions'
import { findCourse } from '../data/courses'
import { usePortal } from '../lib/usePortal'

export default function StudentPortal(): React.JSX.Element {
  const navigate = useNavigate()
  const { state, retry } = usePortal()
  const [searchParams] = useSearchParams()
  const courseId = searchParams.get('course')

  useEffect(() => {
    if (state.status !== 'signedOut') return
    // Drop any stale session first, or /login would send the visitor straight back here.
    void logout()
      .catch(() => undefined)
      .then(() => navigate('/login', { replace: true }))
  }, [state.status, navigate])

  // Opening a course only changes the query string, so Layout does not reset the scroll.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [courseId])

  const handleSignOut = async (): Promise<void> => {
    await logout().catch(() => undefined)
    navigate('/login', { replace: true })
  }

  const data = state.status === 'ready' ? state.data : null
  const openCourse = findCourse(courseId)
  const openModules = data?.courses.find((c) => c.id === courseId)?.modules

  return (
    <div className="pt-20 min-h-screen">
      <div className="page-teal border-b border-gold-400/25 py-8 px-5 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="section-label mb-1">Welcome back</p>
            <h1 className="font-serif text-3xl font-bold text-gold-100">{data?.name || 'Student Dashboard'}</h1>
            {data && <p className="text-sm text-gold-100/70 font-body mt-1">{data.email}</p>}
          </div>
          {data && (
            <button type="button" onClick={() => void handleSignOut()} className="btn-outline !py-2.5 !px-6 !text-sm">Sign Out</button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10">
        {(state.status === 'loading' || state.status === 'signedOut') && (
          <p role="status" className="text-gold-100/80 font-body">Loading your courses…</p>
        )}
        {state.status === 'error' && (
          <div role="alert" className="card-luxury p-8 font-body text-gold-100/80">
            <p className="mb-5">Your courses could not be loaded. Please try again.</p>
            <button type="button" onClick={retry} className="btn-primary">Try Again</button>
          </div>
        )}
        {data && openCourse && openModules && <LessonList course={openCourse} modules={openModules} />}
        {data && !openModules && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2"><MyCourses courses={data.courses} /></div>
            <QuickActions />
          </div>
        )}
      </div>
    </div>
  )
}
