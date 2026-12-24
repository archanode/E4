import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { isAuthHash } from '../../lib/auth'

/**
 * Invite, password-reset and Google links land on the homepage with a token in
 * the URL hash. This sends them to the sign-in page, which redeems the token.
 */
export default function AuthRedirect(): null {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    if (pathname !== '/login' && isAuthHash(hash)) navigate(`/login${hash}`, { replace: true })
  }, [pathname, hash, navigate])
  return null
}
