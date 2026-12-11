import { describe, expect, it } from 'vitest'
import { searchHitIsSaved } from './SearchResults'

describe('searchHitIsSaved', () => {
  it('is saved when the shortlist contains the search hit id', () => {
    expect(searchHitIsSaved(['property-a', 'property-b'], 'property-b')).toBe(true)
  })

  it('is not saved when the shortlist does not contain the search hit id', () => {
    expect(searchHitIsSaved(['property-a'], 'property-b')).toBe(false)
  })

  it('is not saved when the shortlist is empty', () => {
    expect(searchHitIsSaved([], 'property-a')).toBe(false)
  })
})
