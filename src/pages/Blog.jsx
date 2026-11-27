import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import BlogCardGrid from '../components/BlogCardGrid'
import BlogCardList from '../components/BlogCardList'
import { posts, categories } from '../data/helpers'

const POSTS_PER_PAGE = 6

const pillActive = 'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 bg-linear-to-r from-gold-soft to-gold-dark text-night'
const pill = 'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 bg-card text-slate-400 border border-line hover:border-gold/30'
const viewActive = 'p-2 rounded-lg transition-all duration-300 bg-gold text-night'
const view = 'p-2 rounded-lg transition-all duration-300 text-slate-400 hover:text-white'
const pageActive = 'min-w-[44px] h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-linear-to-r from-gold-soft to-gold-dark text-night'
const page = 'min-w-[44px] h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-card text-slate-400 border border-line hover:border-gold/50 hover:text-white'
const arrowDisabled = 'p-3 rounded-xl border transition-all duration-300 bg-night border-line text-slate-600 cursor-not-allowed'
const arrow = 'p-3 rounded-xl border transition-all duration-300 bg-card border-line text-white hover:border-gold/50 hover:bg-card-2'

export default function Blog() {
  // the category lives in the URL (?category=...) so links from the home page work
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'

  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid') // "grid" | "list"
  const [pageState, setCurrentPage] = useState(1)

  const postsTopRef = useRef(null)

  const query = search.trim().toLowerCase()
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory
    const matchesSearch =
      query === '' ||
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.author.name.toLowerCase().includes(query) ||
      post.tags.some((tag) => tag.toLowerCase().includes(query))
    return matchesCategory && matchesSearch
  })

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  // never show a page that doesn't exist (e.g. the category changed from a footer link while on page 3)
  const currentPage = Math.min(pageState, Math.max(totalPages, 1))
  const start = (currentPage - 1) * POSTS_PER_PAGE
  const postsOnPage = filteredPosts.slice(start, start + POSTS_PER_PAGE)
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

  const hasFilters = query !== '' || activeCategory !== 'all'

  function changeCategory(name) {
    if (name === 'all') setSearchParams({})
    else setSearchParams({ category: name })
    setCurrentPage(1)
  }

  function changeSearch(value) {
    setSearch(value)
    setCurrentPage(1)
  }

  function clearFilters() {
    setSearch('')
    setSearchParams({})
    setCurrentPage(1)
  }

  function goToPage(number) {
    if (number < 1 || number > totalPages) return
    setCurrentPage(number)
    postsTopRef.current.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-night">
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-night"></div>
        <div className="absolute inset-0 bg-grid"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-light/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label inline-flex items-center gap-2 mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            مدونتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            استكشف <span className="gradient-text">مقالاتنا</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
        </div>
      </div>

      <div className="sticky top-20 z-40 bg-night/90 backdrop-blur-xl border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="relative w-full md:w-80">
              <input
                className="input-dark w-full px-5 py-3 pr-12"
                type="text"
                placeholder="ابحث في المقالات..."
                value={search}
                onChange={(e) => changeSearch(e.target.value)}
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <button onClick={() => changeCategory('all')} className={activeCategory === 'all' ? pillActive : pill}>
                جميع المقالات
              </button>
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => changeCategory(category.name)}
                  className={activeCategory === category.name ? pillActive : pill}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div ref={postsTopRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-[146px]">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-slate-400">
            عرض <span className="font-bold text-white">{filteredPosts.length}</span> مقالات
          </p>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-card border border-line rounded-xl p-1">
              <button onClick={() => setViewMode('grid')} className={viewMode === 'grid' ? viewActive : view} aria-label="عرض شبكي">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button onClick={() => setViewMode('list')} className={viewMode === 'list' ? viewActive : view} aria-label="عرض قائمة">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {hasFilters && (
              <button onClick={clearFilters} className="text-sm text-slate-500 hover:text-gold flex items-center gap-1 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                مسح الفلاتر
              </button>
            )}
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-card border border-line rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">لا توجد مقالات</h3>
            <p className="text-slate-400 mb-6">حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.</p>
            <button onClick={clearFilters} className="btn-primary inline-flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              إعادة تعيين الفلاتر
            </button>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {postsOnPage.map((post) => (
                  <BlogCardGrid key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {postsOnPage.map((post) => (
                  <BlogCardList key={post.id} post={post} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <>
                <div className="flex justify-center items-center gap-2 mt-12">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={currentPage === 1 ? arrowDisabled : arrow}
                    aria-label="الصفحة السابقة"
                  >
                    <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <div className="flex items-center gap-1">
                    {pageNumbers.map((number) => (
                      <button key={number} onClick={() => goToPage(number)} className={number === currentPage ? pageActive : page}>
                        {number}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={currentPage === totalPages ? arrowDisabled : arrow}
                    aria-label="الصفحة التالية"
                  >
                    <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <p className="text-center text-slate-500 mt-4 text-sm">
                  صفحة {currentPage} من {totalPages}
                </p>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}
