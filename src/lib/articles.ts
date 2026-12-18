import { ArticleOrderByInput, query } from './graphql-api'
import { hygraphRequest } from './hygraph-client'

// For local builds without CMS credentials, link to the published originals.
const archive = [
  [
    '2026-08-07',
    'Kanbrum: Agile for businesses that change their minds',
    'kanbrum-agile-for-businesses-that-change-their-minds',
  ],
  [
    '2025-05-29',
    'It\'s OK to Be Wrong: Why Your "Bad" Ideas Make the Team Better',
    'its-ok-to-be-wrong-why-your-bad-ideas-make-the-team-better',
  ],
  [
    '2025-05-29',
    'Using “How would I react?” to approach difficult situations',
    'using-how-would-i-react-to-approach-difficult-situations',
  ],
  [
    '2025-05-27',
    'The Power of Saying "I don’t know"',
    'the-power-of-saying-i-dont-know',
  ],
  ['2025-04-29', 'You’re the expert, not them', 'you-are-the-expert-not-them'],
  [
    '2025-04-29',
    '“Know when you’ve closed” and other notes on handling challenges',
    'know-when-you-have-closed',
  ],
]

export const useCMS = Boolean(
  import.meta.env.HYGRAPH_ENDPOINT && import.meta.env.HYGRAPH_ACCESS_TOKEN
)
export async function listArticles() {
  if (!useCMS)
    return archive.map(([publishedAt, title, slug]) => ({
      publishedAt,
      title,
      slug,
    }))
  const doc = query((q) => [
    q.articles(
      { orderBy: ArticleOrderByInput.publishedAt_DESC, first: 100 },
      (a) => [a.slug, a.title, a.publishedAt]
    ),
  ])
  const { articles } = await hygraphRequest(doc)
  return articles
}
