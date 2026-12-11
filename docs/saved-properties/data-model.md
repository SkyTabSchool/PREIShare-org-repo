# Saved properties data model

## Migration file
- Path: supabase/migrations/20260415000000_saved_properties.sql
- Foreign key retarget: supabase/migrations/20261210000000_saved_properties_reference_properties.sql
- Creates: public.saved_properties, unique (user_id, property_id), index on user_id, RLS, four policies
- Does not create: properties, property_listings, pgvector, an embedding column, or match_properties

## Columns (later steps must keep these names)
| Column | Type | Rule |
| --- | --- | --- |
| id | uuid | primary key, default gen_random_uuid() |
| user_id | uuid | not null, references auth.users(id) on delete cascade, compared to auth.uid() |
| property_id | uuid | not null, references public.properties(id) on delete cascade |
| created_at | timestamptz | not null, default now() |

## Foreign key target
- Table used: public.properties
- Why this name: Search results and `match_properties` return `public.properties` ids. Those ids are not in `public.property_listings`. Sponsor listing cards do not save through this column.
- This migration does not CREATE that table: yes

## Policies (plain language)
| Policy | Action | Who | Rule |
| --- | --- | --- | --- |
| saved_properties_select_own | SELECT | authenticated | USING user_id = auth.uid() |
| saved_properties_insert_own | INSERT | authenticated | WITH CHECK user_id = auth.uid() |
| saved_properties_update_own | UPDATE | authenticated | USING and WITH CHECK user_id = auth.uid() |
| saved_properties_delete_own | DELETE | authenticated | USING user_id = auth.uid() |
| (none) | any | anon | no policy; privileges revoked |

## Second-pass review (you write this, not the agent)
- Reviewed SQL before apply: yes
- Reviewer: Kory Anderson
- Date: 2026-12-09
- Problems sent back to the agent: none, or a short list

## Apply status
- Existing Supabase project label only (no URL with a key, no password): yixnhrotyolbriyirijf
- Applied / Not applied yet: yes
- New Supabase project created: no

## Risks
- A hidden Save button is not isolation. These policies are.
- The service role bypasses RLS. That key is not in this repo.
