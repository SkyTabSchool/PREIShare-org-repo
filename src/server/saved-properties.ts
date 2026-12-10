// SERVER-ONLY. Do not import this module from browser components.
// List, save, and remove public.saved_properties for the signed-in investor.
//
// createRequestSupabase uses the anon key plus the sponsor session, so the
// saved_properties policies still apply. Do not switch these queries to the
// service-role client. The browser may send a property id. user_id always
// comes from auth.getUser().
import { createServerFn } from '@tanstack/react-start'
import { setResponseHeader } from '@tanstack/react-start/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { createRequestSupabase } from './sponsor-session.server'
import type { Database } from '../lib/supabase/types'
import type { SavedProperty } from '../types'
import type { SavedPropertyListing } from '../types/saved-property'

type RequestSupabase = Awaited<ReturnType<typeof createRequestSupabase>>

type SavedRow = {
  id: string
  user_id: string
  property_id: string
  created_at: string
}

type SavedPropertiesSchema = {
  public: {
    Tables: {
      saved_properties: {
        Row: SavedRow
        Insert: {
          user_id: string
          property_id: string
          id?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          property_id?: string
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

const hiddenListing: SavedPropertyListing = {
  title: '',
  description: null,
  location: null,
}

export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) return false
  return rowUserId === sessionUserId
}

function savedProperties(supabase: SupabaseClient<Database>) {
  return (supabase as unknown as SupabaseClient<SavedPropertiesSchema>).from('saved_properties')
}

function toSavedProperty(row: SavedRow, listing: SavedPropertyListing): SavedProperty {
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing,
  }
}

function listingSnapshot(row: {
  title: string
  description: string | null
  address_line1: string
  city: string
  region: string | null
}): SavedPropertyListing {
  const place = row.region ? `${row.city}, ${row.region}` : row.city
  return {
    title: row.title,
    description: row.description,
    location: `${row.address_line1}, ${place}`,
  }
}

async function listingsById(
  supabase: RequestSupabase,
  propertyIds: string[],
): Promise<Map<string, SavedPropertyListing>> {
  const listings = new Map<string, SavedPropertyListing>()
  if (propertyIds.length === 0) return listings

  const { data, error } = await supabase
    .from('property_listings')
    .select('id, title, description, address_line1, city, region')
    .in('id', propertyIds)

  if (error || !data) return listings

  for (const row of data) {
    listings.set(row.id, listingSnapshot(row))
  }
  return listings
}

async function listingFor(
  supabase: RequestSupabase,
  propertyId: string,
): Promise<SavedPropertyListing> {
  const listings = await listingsById(supabase, [propertyId])
  return listings.get(propertyId) ?? hiddenListing
}

export type ListSavedResult =
  | { ok: true; items: SavedProperty[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedProperty }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

function privateResponse() {
  setResponseHeader('Cache-Control', 'no-store')
}

async function sessionUserId(): Promise<
  { ok: true; userId: string; supabase: RequestSupabase } | { ok: false; error: string }
> {
  const supabase = await createRequestSupabase()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data.user?.id) {
    return { ok: false, error: 'Sign in required.' }
  }
  return { ok: true, userId: data.user.id, supabase }
}

function propertyIdFromBrowser(
  input: unknown,
): { ok: true; propertyId: string } | { ok: false; error: string } {
  if (!input || typeof input !== 'object') {
    return { ok: false, error: 'A property id is required.' }
  }

  const body = input as {
    propertyId?: unknown
    userId?: unknown
    user_id?: unknown
  }
  if (body.userId || body.user_id) {
    return { ok: false, error: 'Do not send a user id from the browser.' }
  }

  const propertyId = typeof body.propertyId === 'string' ? body.propertyId.trim() : ''
  if (!propertyId) {
    return { ok: false, error: 'A property id is required.' }
  }
  return { ok: true, propertyId }
}

export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    privateResponse()
    const session = await sessionUserId()
    if (!session.ok) return session

    const { data, error } = await savedProperties(session.supabase)
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) return { ok: false, error: 'Could not load your saved properties.' }

    const rows = (data ?? []).filter((row) => savedRowBelongsToUser(row.user_id, session.userId))
    const listings = await listingsById(
      session.supabase,
      rows.map((row) => row.property_id),
    )
    const items = rows.map((row) =>
      toSavedProperty(row, listings.get(row.property_id) ?? hiddenListing),
    )

    return { ok: true, items }
  },
)

export const saveProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    privateResponse()
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionUserId()
    if (!session.ok) return session

    const { data: existing, error: readError } = await savedProperties(session.supabase)
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (existing && savedRowBelongsToUser(existing.user_id, session.userId)) {
      return {
        ok: true,
        saved: toSavedProperty(existing, await listingFor(session.supabase, existing.property_id)),
      }
    }

    const { data: inserted, error: insertError } = await savedProperties(session.supabase)
      .insert({ user_id: session.userId, property_id: property.propertyId })
      .select('id, user_id, property_id, created_at')
      .single()

    if (insertError) {
      const { data: again } = await savedProperties(session.supabase)
        .select('id, user_id, property_id, created_at')
        .eq('user_id', session.userId)
        .eq('property_id', property.propertyId)
        .maybeSingle()
      if (again && savedRowBelongsToUser(again.user_id, session.userId)) {
        return {
          ok: true,
          saved: toSavedProperty(again, await listingFor(session.supabase, again.property_id)),
        }
      }
      return { ok: false, error: 'Could not save this property.' }
    }

    if (!inserted || !savedRowBelongsToUser(inserted.user_id, session.userId)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return {
      ok: true,
      saved: toSavedProperty(inserted, await listingFor(session.supabase, inserted.property_id)),
    }
  })

export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    privateResponse()
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionUserId()
    if (!session.ok) return session

    const { data: existing, error: readError } = await savedProperties(session.supabase)
      .select('id, user_id, property_id')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (!existing) return { ok: true, removed: false }
    if (!savedRowBelongsToUser(existing.user_id, session.userId)) {
      return { ok: false, error: 'You can only remove your own saved property.' }
    }

    const { error: deleteError } = await savedProperties(session.supabase)
      .delete()
      .eq('id', existing.id)
      .eq('user_id', session.userId)

    if (deleteError) return { ok: false, error: 'Could not remove this property.' }
    return { ok: true, removed: true }
  })
