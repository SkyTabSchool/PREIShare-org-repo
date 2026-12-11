/**
 * One saved property on an investor's private shortlist.
 *
 * Align this file with:
 * - supabase/migrations/20260415000000_saved_properties.sql
 * - docs/saved-properties/data-model.md
 *
 * DATABASE fields are columns stored on saved_properties.
 * SCREEN fields live under `listing`. They are copied from the existing
 * properties listing so a later /saved page can show a card. They are not
 * new columns, and this file must not add an embedding or vector field.
 * Sprint 5 already stores one embedding on properties.
 *
 * UUIDs and timestamps come back from the database as strings.
 * If the migration uses different column names, use those names here.
 * Add updated_at: string only when the migration has that column.
 */

/** Columns stored on saved_properties. Not the whole listing. */
export type SavedPropertyRow = {
  /** DATABASE. Primary key of this shortlist row. */
  id: string;
  /** DATABASE. Signed-in investor. Policies compare this to auth.uid(). */
  user_id: string;
  /** DATABASE. Foreign key to the existing properties row. Not a copy of the listing. */
  property_id: string;
  /** DATABASE. When this investor saved the property (timestamp as text). */
  created_at: string;
};

/**
 * SCREEN only. Display fields from the existing properties listing.
 * Same words as the listing cards: title, description, location.
 * Do not add price-only guesses or an embedding array here.
 */
export type SavedPropertyListing = {
  title: string;
  description: string | null;
  location: string | null;
};

/**
 * What a later /saved page needs for one saved property:
 * the stored shortlist row plus the listing snapshot for the screen.
 */
export type SavedProperty = SavedPropertyRow & {
  listing: SavedPropertyListing;
};
