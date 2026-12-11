// Save or remove one listing on the signed-in investor's shortlist.
import { useState } from 'react'
import { removeSavedProperty, saveProperty } from '../../server/saved-properties'

export type SavePropertyButtonProps = {
  propertyId: string
  initiallySaved: boolean
}

export function SavePropertyButton({ propertyId, initiallySaved }: SavePropertyButtonProps) {
  const [saved, setSaved] = useState(initiallySaved)
  const [working, setWorking] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    if (working) return
    const id = propertyId.trim()
    if (!id) {
      setError('A property id is required.')
      return
    }

    const wasSaved = saved
    setError(null)
    setWorking(true)
    try {
      const result = wasSaved
        ? await removeSavedProperty({ data: { propertyId: id } })
        : await saveProperty({ data: { propertyId: id } })

      if (!result.ok) {
        setError(result.error)
        return
      }
      setSaved(!wasSaved)
    } finally {
      setWorking(false)
    }
  }

  const label = working ? 'Working' : saved ? 'Saved' : 'Save'

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        className="demo-button"
        disabled={working}
        aria-busy={working}
        onClick={() => {
          void handleClick()
        }}
      >
        {label}
      </button>
      {error ? (
        <p className="m-0 text-sm text-[#9f3030]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
