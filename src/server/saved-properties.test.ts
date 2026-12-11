import { describe, expect, it } from 'vitest'
import { listingFromProperty, savedRowBelongsToUser } from './saved-properties'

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

describe('listingFromProperty', () => {
  it('copies title, description, and city plus state from the properties row', () => {
    expect(
      listingFromProperty({
        title: 'Irrigated cropland parcel with productive soils',
        description: 'A parcel with water rights.',
        city: 'Twin Falls',
        state: 'ID',
      }),
    ).toEqual({
      title: 'Irrigated cropland parcel with productive soils',
      description: 'A parcel with water rights.',
      location: 'Twin Falls, ID',
    })
  })

  it('drops blank description and place parts', () => {
    expect(
      listingFromProperty({
        title: '  River cottage  ',
        description: '   ',
        city: 'Boise',
        state: null,
      }),
    ).toEqual({
      title: 'River cottage',
      description: null,
      location: 'Boise',
    })
  })

  it('returns an empty listing when the properties row is missing', () => {
    expect(listingFromProperty(null)).toEqual({
      title: '',
      description: null,
      location: null,
    })
  })
})
