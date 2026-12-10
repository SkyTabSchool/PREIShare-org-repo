// SERVER-ONLY. Do not import this module from browser components.
// List, save, and remove public.saved_properties for the signed-in investor.
//
// createRequestSupabase uses the anon key plus the sponsor session, so the
// saved_properties policies still apply. Do not switch these queries to the
// service-role client. This module reads and writes only saved_properties.
// The browser may send a property id. user_id always comes from auth.getUser().
import { createServerFn } from '@tanstack/react-start'
import { setResponseHeader } from '@tanstack/react-start/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { createRequestSupabase } from './sponsor-session.server'
import type { Database } from '../lib/supabase/types'
import type { SavedProperty } from '../types'

// Routes and buttons import this module. Call createRequestSupabase and
// setResponseHeader only inside createServerFn handlers so the client build
// does not keep sponsor-session.server.ts or @tanstack/react-start/server.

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

function toSavedProperty(row: SavedRow): SavedProperty {
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing: {
      title: '',
      description: null,
      location: null,
    },
  }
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

async function sessionUserId(supabase: SupabaseClient<Database>): Promise<
  | { ok: true; userId: string; supabase: SupabaseClient<Database> }
  | { ok: false; error: string }
> {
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
    setResponseHeader('Cache-Control', 'no-store')
    const session = await sessionUserId(await createRequestSupabase())
    if (!session.ok) return session

    const { data, error } = await savedProperties(session.supabase)
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) return { ok: false, error: 'Could not load your saved properties.' }

    const items = (data ?? [])
      .filter((row) => savedRowBelongsToUser(row.user_id, session.userId))
      .map((row) => toSavedProperty(row))

    return { ok: true, items }
  },
)

export const saveProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    setResponseHeader('Cache-Control', 'no-store')
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionUserId(await createRequestSupabase())
    if (!session.ok) return session

    const { data: existing, error: readError } = await savedProperties(session.supabase)
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (existing && savedRowBelongsToUser(existing.user_id, session.userId)) {
      return { ok: true, saved: toSavedProperty(existing) }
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
        return { ok: true, saved: toSavedProperty(again) }
      }
      return { ok: false, error: 'Could not save this property.' }
    }

    if (!inserted || !savedRowBelongsToUser(inserted.user_id, session.userId)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return { ok: true, saved: toSavedProperty(inserted) }
  })

export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    setResponseHeader('Cache-Control', 'no-store')
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionUserId(await createRequestSupabase())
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
