// Similar listings for one saved property.
// The page passes the listing id (property_id). This component loads that
// listing's text on the server, then calls searchPropertiesByText.
import { useEffect, useState } from 'react'
import { createServerFn } from '@tanstack/react-start'
import { searchPropertiesByText } from '../../lib/property-search'

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  /** Listing id from the saved row (saved_properties.property_id). */
  propertyId: string
}

const MAX_SIMILAR = 3

const loadSimilarListings = createServerFn({ method: 'POST' })
  .validator((input: unknown) => {
    if (!input || typeof input !== 'object') {
      throw new Error('A listing id is required.')
    }
    const propertyId = (input as { propertyId?: unknown }).propertyId
    if (typeof propertyId !== 'string' || !propertyId.trim()) {
      throw new Error('A listing id is required.')
    }
    return { propertyId: propertyId.trim() }
  })
  .handler(async ({ data }): Promise<SimilarListing[]> => {
    const query = await listingText(data.propertyId)
    if (!query) return []

    const matches = await searchPropertiesByText(query, MAX_SIMILAR + 1)
    return matches
      .filter((row) => row.id !== data.propertyId)
      .slice(0, MAX_SIMILAR)
      .map((row) => ({ id: row.id, title: row.title }))
  })

async function listingText(propertyId: string): Promise<string> {
  const { createRequestSupabase } = await import('../../server/sponsor-session.server')
  const supabase = await createRequestSupabase()
  const { data, error } = await supabase
    .from('property_listings')
    .select('title, description, city')
    .eq('id', propertyId)
    .maybeSingle()

  if (error) {
    throw new Error('Could not load this listing.')
  }
  if (!data) return ''

  return [data.title, data.description ?? '', data.city]
    .map((part) => part.trim())
    .filter(Boolean)
    .join('\n\n')
}

export function MoreLikeThis({ propertyId }: MoreLikeThisProps) {
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      try {
        const matches = await loadSimilarListings({ data: { propertyId } })
        if (!ignore) {
          setItems(matches)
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
  }, [propertyId])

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
