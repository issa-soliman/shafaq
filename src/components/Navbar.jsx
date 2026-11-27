import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const active =
  'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 bg-linear-to-r from-gold-soft to-gold-dark text-night'
const inactive = 'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-slate-400 hover:text-white'
const mobileActive = 'px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 bg-gold/10 text-gold border border-gold/30'
const mobileInactive = 'px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 text-slate-400 hover:bg-card-2 hover:text-white'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-night/95 backdrop-blur-xl border-b border-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link className="flex items-center gap-3 group" to="/">
            <img className="w-12 h-12 group-hover:scale-105 transition-all duration-300" src="/logo.svg" alt="شَفَق" />
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-linear-to-r from-white to-slate-300 bg-clip-text text-transparent">شَفَق</span>
              <span className="text-xs text-gold/80 hidden sm:block tracking-wide">عالم التصوير الفوتوغرافي</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center">
            <div className="flex items-center bg-card rounded-full p-1.5 border border-line">
              <NavLink to="/" end className={({ isActive }) => (isActive ? active : inactive)}>
                الرئيسية
              </NavLink>
              <NavLink to="/blog" className={({ isActive }) => (isActive ? active : inactive)}>
                المدونة
              </NavLink>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/blog"
              aria-label="بحث"
              className="p-3 text-slate-500 hover:text-gold hover:bg-card rounded-xl transition-all duration-300 border border-transparent hover:border-line"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </Link>
            <Link className="btn-primary text-sm" to="/blog">ابدأ القراءة</Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-3 text-slate-400 hover:text-white hover:bg-card rounded-xl transition-all duration-300 border border-transparent hover:border-line"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-4' : 'max-h-0'}`}>
          <div className="bg-card backdrop-blur-xl rounded-2xl p-4 border border-line">
            <div className="flex flex-col space-y-1">
              <NavLink to="/" end onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? mobileActive : mobileInactive)}>
                الرئيسية
              </NavLink>
              <NavLink to="/blog" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? mobileActive : mobileInactive)}>
                المدونة
              </NavLink>
              <Link onClick={() => setIsOpen(false)} className="btn-primary text-sm text-center mt-2" to="/blog">ابدأ القراءة</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
