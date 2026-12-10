// Similar listings for one saved property.
// searchPropertiesByText is server-only and takes listing text, not a property id.
import { useEffect, useState } from 'react'
import { createServerFn } from '@tanstack/react-start'
import type { SavedProperty } from '../../types/saved-property'
import { searchPropertiesByText } from '../../lib/property-search'

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  saved: SavedProperty
}

const MAX_SIMILAR = 3

const loadSimilarListings = createServerFn({ method: 'POST' })
  .validator((input: unknown) => {
    if (!input || typeof input !== 'object') {
      throw new Error('A listing query is required.')
    }
    const query = (input as { query?: unknown }).query
    if (typeof query !== 'string' || !query.trim()) {
      throw new Error('A listing query is required.')
    }
    return { query: query.trim() }
  })
  .handler(async ({ data }): Promise<SimilarListing[]> => {
    const matches = await searchPropertiesByText(data.query, MAX_SIMILAR + 1)
    return matches.map((row) => ({ id: row.id, title: row.title }))
  })

function readPropertyId(saved: SavedProperty): string {
  const record = saved as SavedProperty & {
    property_id?: string
    propertyId?: string
  }
  const id = record.property_id ?? record.propertyId
  if (!id) {
    throw new Error('SavedProperty has no property id')
  }
  return id
}

function listingQuery(saved: SavedProperty): string {
  return [saved.listing.title, saved.listing.description ?? '', saved.listing.location ?? '']
    .map((part) => part.trim())
    .filter(Boolean)
    .join('\n\n')
}

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const propertyId = readPropertyId(saved)
  const query = listingQuery(saved)
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      try {
        if (!query) {
          if (!ignore) {
            setItems([])
            setStatus('ready')
          }
          return
        }

        const matches = await loadSimilarListings({ data: { query } })
        const others = matches.filter((row) => row.id !== propertyId).slice(0, MAX_SIMILAR)
        if (!ignore) {
          setItems(others)
          setStatus('ready')
        }
      } catch {
        if (!ignore) {
          setStatus('error')
        }
      }
    }

    void loadSimilar()
    return () => {
      ignore = true
    }
  }, [propertyId, query])

  if (status === 'loading') {
    return <p>Looking for similar listings…</p>
  }

  if (status === 'error') {
    return <p>Similar listings could not be loaded. Try again later.</p>
  }

  if (items.length === 0) {
    return <p>No similar listings yet.</p>
  }

  return (
    <section>
      <h2>More like this</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </section>
  )
}

export default MoreLikeThis
