import { ArticleOrderByInput, query } from './graphql-api'
import { hygraphRequest } from './hygraph-client'

type ArchivedArticle = {
  title: string
  publishedAt: string
  content: { html: string; text: string }
}

// Each snapshot is a published article. The filename is its original slug.
// Using the same source for both the index and paths keeps previews self-contained.
const archive = import.meta.glob<ArchivedArticle>('../data/articles/*.json', {
  eager: true,
  import: 'default',
})
const useCMS = Boolean(
  import.meta.env.HYGRAPH_ENDPOINT && import.meta.env.HYGRAPH_ACCESS_TOKEN
)
export async function listArticles() {
  if (!useCMS) {
    return Object.entries(archive)
      .map(([file, { title, publishedAt }]) => ({
        slug: file
          .split('/')
          .pop()!
          .replace(/\.json$/, ''),
        title,
        publishedAt,
      }))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  }
  const doc = query((q) => [
    q.articles(
      { orderBy: ArticleOrderByInput.publishedAt_DESC, first: 100 },
      (a) => [a.slug, a.title, a.publishedAt]
    ),
  ])
  const { articles } = await hygraphRequest(doc)
  return articles
}

export async function getArticle(slug: string) {
  if (!useCMS) return archive['../data/articles/' + slug + '.json']
  const doc = query((q) => [
    q.article({ where: { slug } }, (a) => [
      a.title,
      a.content((c) => [c.html, c.text]),
      a.publishedAt,
    ]),
  ])
  const { article } = await hygraphRequest(doc)
  return article
}
