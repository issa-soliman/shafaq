import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { posts, formatDate, formatShortDate, parseContent } from '../data/helpers'
import NotFound from './NotFound'

const iconBox = 'w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center border border-gold/30'
const shareBtn =
  'w-11 h-11 bg-card-2 border border-line rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:border-transparent transition-all duration-300'
const tag =
  'px-4 py-2 bg-card-2 text-slate-400 text-sm rounded-full border border-line hover:border-gold/50 hover:text-gold transition-colors cursor-pointer'

export default function BlogDetails() {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)

  const post = posts.find((p) => p.slug === slug)

  if (!post) return <NotFound />

  const blocks = parseContent(post.content)
  const headings = blocks.filter((block) => block.type === 'h2')
  const relatedPosts = posts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3)

  const pageUrl = encodeURIComponent(window.location.href)
  const pageTitle = encodeURIComponent(post.title)

  function openShare(url) {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function copyLink() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <article className="bg-night min-h-screen">
      <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <img className="absolute inset-0 w-full h-full object-cover" src={post.image} alt={post.title} />
        <div className="absolute inset-0 bg-linear-to-t from-night via-night/50 to-transparent"></div>
        <div className="absolute inset-0 bg-linear-to-r from-night/30 to-transparent"></div>

        <div className="absolute top-8 right-8 left-8">
          <nav className="inline-flex items-center gap-2 px-4 py-2 bg-black/30 backdrop-blur-md rounded-full text-sm border border-white/10">
            <Link className="text-white/70 hover:text-white transition-colors" to="/">
              <i className="fa-solid fa-home"></i>
            </Link>
            <i className="fa-solid fa-chevron-left text-white/30 text-xs"></i>
            <Link className="text-white/70 hover:text-white transition-colors" to="/blog">المدونة</Link>
            <i className="fa-solid fa-chevron-left text-white/30 text-xs"></i>
            <span className="text-gold-soft font-medium truncate max-w-[200px]">{post.category}</span>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Link
                className="px-4 py-2 bg-gold text-night text-sm font-bold rounded-full hover:bg-gold-soft transition-colors"
                to={`/blog?category=${post.category}`}
              >
                {post.category}
              </Link>
              <div className="flex items-center gap-4 text-white/70 text-sm">
                <span className="flex items-center gap-2">
                  <i className="fa-regular fa-calendar"></i>
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-2">
                  <i className="fa-regular fa-clock"></i>
                  {post.readTime}
                </span>
              </div>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl">{post.title}</h1>

            <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 w-fit">
              <img className="w-14 h-14 rounded-full object-cover ring-2 ring-gold/50" src={post.author.avatar} alt={post.author.name} />
              <div>
                <p className="font-bold text-white">{post.author.name}</p>
                <p className="text-sm text-white/60">{post.author.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12">
          <div className="order-2 lg:order-1">
            <div className="p-6 bg-linear-to-r from-gold/10 to-gold-light/5 rounded-2xl border border-gold/20 mb-10">
              <p className="text-lg text-slate-200 leading-relaxed italic">"{post.excerpt}"</p>
            </div>

            <div>
              {blocks.map((block, index) =>
                block.type === 'h2' ? (
                  <h2
                    key={index}
                    id={block.id}
                    className="text-2xl md:text-3xl font-bold text-white mt-14 mb-6 flex items-center gap-4 scroll-mt-24"
                  >
                    <span className="flex items-center justify-center w-10 h-10 bg-gold/10 rounded-xl border border-gold/30">
                      <i className="fa-solid fa-camera text-gold"></i>
                    </span>
                    {block.text}
                  </h2>
                ) : (
                  <p key={index} className="text-slate-300 leading-relaxed mb-6 text-lg">
                    {block.text}
                  </p>
                ),
              )}
            </div>

            <div className="mt-14 p-6 bg-night-2 rounded-2xl border border-line">
              <div className="flex items-center gap-3 mb-4">
                <div className={iconBox}>
                  <i className="fa-solid fa-tags text-gold"></i>
                </div>
                <h3 className="font-bold text-white">الوسوم</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className={tag}>
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 p-6 bg-night-2 rounded-2xl border border-line">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className={iconBox}>
                    <i className="fa-solid fa-share-nodes text-gold"></i>
                  </div>
                  <h3 className="font-bold text-white">شارك المقال</h3>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openShare(`https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`)}
                    className={`${shareBtn} hover:bg-[#1da1f2]`}
                    aria-label="شارك على X"
                  >
                    <i className="fa-brands fa-x-twitter"></i>
                  </button>
                  <button
                    onClick={() => openShare(`https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`)}
                    className={`${shareBtn} hover:bg-[#0077b5]`}
                    aria-label="شارك على LinkedIn"
                  >
                    <i className="fa-brands fa-linkedin-in"></i>
                  </button>
                  <button
                    onClick={() => openShare(`https://wa.me/?text=${pageTitle}%20${pageUrl}`)}
                    className={`${shareBtn} hover:bg-[#25d366]`}
                    aria-label="شارك على واتساب"
                  >
                    <i className="fa-brands fa-whatsapp"></i>
                  </button>
                  <button onClick={copyLink} className={`${shareBtn} hover:bg-gold hover:text-night`} aria-label="نسخ الرابط">
                    <i className={`fa-solid ${copied ? 'fa-check' : 'fa-link'}`}></i>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 p-8 bg-linear-to-br from-card to-night-2 rounded-2xl border border-line">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <img className="w-24 h-24 rounded-2xl object-cover ring-4 ring-gold/20" src={post.author.avatar} alt={post.author.name} />
                <div className="text-center sm:text-right flex-1">
                  <span className="text-xs text-gold font-semibold uppercase tracking-wider">كاتب المقال</span>
                  <h3 className="text-xl font-bold text-white mt-1">{post.author.name}</h3>
                  <p className="text-slate-500 text-sm mb-3">{post.author.role}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {post.author.role} شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="p-6 bg-night-2 rounded-2xl border border-line">
                <div className="flex items-center gap-3 mb-5">
                  <div className={iconBox}>
                    <i className="fa-solid fa-list text-gold"></i>
                  </div>
                  <h3 className="font-bold text-white">محتويات المقال</h3>
                </div>
                <nav className="space-y-2">
                  {headings.map((heading, index) => (
                    <a
                      key={heading.id}
                      className="flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:text-gold hover:bg-gold/5 transition-all duration-300 group"
                      href={`#${heading.id}`}
                    >
                      <span className="flex items-center justify-center w-6 h-6 bg-card-2 rounded-lg text-xs font-bold text-slate-500 group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                        {index + 1}
                      </span>
                      <span className="text-sm">{heading.text}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="p-6 bg-night-2 rounded-2xl border border-line">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-night rounded-xl">
                    <i className="fa-regular fa-clock text-gold text-xl mb-2"></i>
                    <p className="text-white font-bold">{post.readTime}</p>
                    <p className="text-slate-500 text-xs">وقت القراءة</p>
                  </div>
                  <div className="text-center p-4 bg-night rounded-xl">
                    <i className="fa-regular fa-calendar text-gold text-xl mb-2"></i>
                    <p className="text-white font-bold text-sm">{formatShortDate(post.date)}</p>
                    <p className="text-slate-500 text-xs">تاريخ النشر</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-linear-to-br from-gold/10 to-gold-light/5 rounded-2xl border border-gold/20">
                <div className="text-center">
                  <div className="w-14 h-14 bg-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <i className="fa-solid fa-envelope text-gold text-xl"></i>
                  </div>
                  <h3 className="font-bold text-white mb-2">لا تفوّت جديدنا</h3>
                  <p className="text-slate-400 text-sm mb-4">اشترك للحصول على أحدث المقالات</p>
                  <Link
                    className="block w-full py-3 bg-gold text-night font-semibold rounded-xl hover:bg-gold-soft transition-colors text-center"
                    to="/blog"
                  >
                    تصفح المزيد
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-line">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center border border-gold/30">
                  <i className="fa-solid fa-images text-gold text-xl"></i>
                </span>
                <div>
                  <h2 className="text-2xl font-bold text-white">مقالات قد تعجبك</h2>
                  <p className="text-slate-500 text-sm">استكشف المزيد من المحتوى المميز</p>
                </div>
              </div>
              <Link className="hidden sm:flex items-center gap-2 text-gold hover:text-gold-light transition-colors group" to="/blog">
                عرض الكل
                <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  className="group relative bg-night-2 rounded-2xl overflow-hidden border border-line hover:border-gold/30 transition-all duration-500"
                  to={`/blog/${related.slug}`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      src={related.image}
                      alt={related.title}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-night-2 to-transparent"></div>
                    <span className="absolute top-4 right-4 px-3 py-1 bg-gold text-night text-xs font-bold rounded-full">
                      {related.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-white group-hover:text-gold transition-colors line-clamp-2 mb-3">{related.title}</h3>
                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <img className="w-6 h-6 rounded-full" src={related.author.avatar} alt={related.author.name} />
                        {related.author.name}
                      </span>
                      <span>{related.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
