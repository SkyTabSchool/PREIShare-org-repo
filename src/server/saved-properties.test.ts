import { describe, expect, it } from 'vitest'
import { savedRowBelongsToUser } from './saved-properties'

describe('savedRowBelongsToUser', () => {
  it('returns true when the row and session share the same id', () => {
    const rowUserId = 'investor-1'
    const sessionUserId = 'investor-1'
    expect(savedRowBelongsToUser(rowUserId, sessionUserId)).toBe(true)
  })

  it('returns false when the row and session ids differ', () => {
    const rowUserId = 'investor-1'
    const sessionUserId = 'investor-2'
    expect(savedRowBelongsToUser(rowUserId, sessionUserId)).toBe(false)
  })

  it('returns false when either id is missing', () => {
    const sessionUserId = 'investor-1'
    const rowUserId = 'investor-1'

    expect(savedRowBelongsToUser(null, sessionUserId)).toBe(false)
    expect(savedRowBelongsToUser(undefined, sessionUserId)).toBe(false)
    expect(savedRowBelongsToUser('', sessionUserId)).toBe(false)
    expect(savedRowBelongsToUser(rowUserId, null)).toBe(false)
    expect(savedRowBelongsToUser(rowUserId, undefined)).toBe(false)
    expect(savedRowBelongsToUser(rowUserId, '')).toBe(false)
  })
})
