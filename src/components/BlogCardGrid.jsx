import { Link } from 'react-router-dom'
import { formatDate } from '../data/helpers'

export default function BlogCardGrid({ post }) {
  return (
    <article className="group card overflow-hidden">
      <Link className="block" to={`/blog/${post.slug}`}>
        <div className="relative h-52 overflow-hidden">
          <img
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            src={post.image}
            alt={post.title}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-night/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-line-2">
              {post.category}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {post.readTime}
            </span>
            <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
            <span>{formatDate(post.date)}</span>
          </div>

          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors duration-300 line-clamp-2 leading-tight">
            {post.title}
          </h3>
          <p className="text-slate-400 mb-5 line-clamp-2 text-sm leading-relaxed">{post.excerpt}</p>

          <div className="flex items-center justify-between pt-4 border-t border-line">
            <div className="flex items-center gap-3">
              <img className="w-9 h-9 rounded-full object-cover ring-2 ring-line" src={post.author.avatar} alt={post.author.name} />
              <div>
                <p className="text-sm font-medium text-white">{post.author.name}</p>
                <p className="text-xs text-slate-500">{post.author.role}</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors duration-300 border border-gold/20 group-hover:border-transparent">
              <svg className="w-4 h-4 text-gold group-hover:text-night transition-colors duration-300 rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
