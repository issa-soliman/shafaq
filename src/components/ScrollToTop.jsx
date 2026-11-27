import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// when the page (path) changes, start at the top instead of where you were scrolled
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
