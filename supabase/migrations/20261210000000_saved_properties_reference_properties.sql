-- Point the shortlist at public.properties.
-- Search and match_properties return properties ids. Those ids are not in
-- property_listings. property_listings stays the sponsor inventory.

alter table public.saved_properties
  drop constraint if exists saved_properties_property_id_fkey;

alter table public.saved_properties
  add constraint saved_properties_property_id_fkey
  foreign key (property_id)
  references public.properties (id)
  on delete cascade;
