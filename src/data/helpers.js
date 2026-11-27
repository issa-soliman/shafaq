import data from './db.json'

export const posts = data.posts
export const categories = data.categories
export const siteInfo = data.siteInfo

export function formatDate(date) {
  return new Date(date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function formatShortDate(date) {
  return new Date(date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' })
}

// how many posts are in a category (the counts inside db.json are not accurate)
export function countPosts(categoryName) {
  return posts.filter((post) => post.category === categoryName).length
}

export const categoryIcons = {
  'إضاءة': 'fa-sun',
  'بورتريه': 'fa-user',
  'مناظر طبيعية': 'fa-mountain-sun',
  'تقنيات': 'fa-sliders',
  'معدات': 'fa-camera',
}

/* Splits the post text into blocks: paragraphs are separated by an empty line,
   headings start with "## ". Returns [{ type: 'p' | 'h2', text, id? }] */
export function parseContent(content) {
  let headingNumber = 0
  return content.split('\n\n').map((block) => {
    if (block.startsWith('## ')) {
      const heading = { type: 'h2', text: block.replace('## ', ''), id: `section-${headingNumber}` }
      headingNumber++
      return heading
    }
    return { type: 'p', text: block }
  })
}

