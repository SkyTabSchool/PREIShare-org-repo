// Signed-in shortlist. Unsigned visitors are redirected before saved rows load.
// Same gate as /dashboard: readSponsorSession, then /login. No app shell.
import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { listSavedProperties } from '../server/saved-properties'
import { readSponsorSession } from '../server/sponsor-session'

export const Route = createFileRoute('/saved')({
  beforeLoad: async () => {
    const session = await readSponsorSession()
    if (!session) {
      throw redirect({ to: '/login' })
    }
    return { session }
  },
  loader: () => listSavedProperties(),
  component: SavedPropertiesPage,
})

function SavedPropertiesPage() {
  const result = Route.useLoaderData()

  return (
    <main className="demo-page">
      <section className="demo-panel mx-auto max-w-xl">
        <h1 className="demo-title text-3xl">Saved properties</h1>
        <p className="demo-muted mt-2 mb-6 text-sm">
          Properties you saved. This page loads your shortlist only.
        </p>

        {!result.ok ? (
          <p className="mb-0 text-sm text-[#9f3030]" role="alert">
            Your saved properties could not be loaded.
          </p>
        ) : result.items.length === 0 ? (
          <p className="demo-muted mb-0 text-sm">
            You have not saved any properties yet.{' '}
            <Link to="/search" className="font-semibold text-[var(--sea-ink)]">
              Search properties
            </Link>
          </p>
        ) : (
          <ul className="m-0 grid list-none gap-6 p-0">
            {result.items.map((saved) => (
              <li key={saved.id}>
                <article>
                  <h2 className="text-lg font-semibold text-[var(--sea-ink)]">
                    {saved.listing.title.trim() || 'Saved property'}
                  </h2>
                  {saved.listing.location ? (
                    <p className="demo-muted mt-1 mb-0 text-sm">{saved.listing.location}</p>
                  ) : null}
                  {saved.listing.description ? (
                    <p className="mt-2 mb-0 text-sm">{saved.listing.description}</p>
                  ) : null}
                  <MoreLikeThis propertyId={saved.property_id} />
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
