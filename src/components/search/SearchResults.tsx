// Search hits returned by POST /api/properties/search. Props in only.
import { SavePropertyButton } from '../listings/SavePropertyButton'

export type SearchHit = {
  id: string
  title: string
  description: string
  similarity: number | null
}

export function searchHitIsSaved(savedPropertyIds: readonly string[], propertyId: string): boolean {
  return savedPropertyIds.includes(propertyId)
}

export function SearchResults({
  results,
  savedPropertyIds,
}: {
  results: SearchHit[]
  savedPropertyIds: readonly string[]
}) {
  return (
    <ul className="mt-6 grid list-none gap-3 p-0">
      {results.map((hit) => (
        <li key={hit.id} className="demo-list-item">
          <strong className="text-[var(--sea-ink)]">{hit.title}</strong>
          <p className="mt-1 mb-2 text-sm text-[var(--sea-ink-soft)]">{snippet(hit.description)}</p>
          <p className="m-0 text-sm text-[var(--sea-ink)]">
            Similarity: {formatSimilarity(hit.similarity)}
          </p>
          <div className="mt-3">
            <SavePropertyButton
              propertyId={hit.id}
              initiallySaved={searchHitIsSaved(savedPropertyIds, hit.id)}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

function snippet(description: string): string {
  if (description.length <= 160) return description
  return `${description.slice(0, 160)}…`
}

function formatSimilarity(similarity: number | null): string {
  if (similarity === null) return '—'
  return similarity.toFixed(3)
}
