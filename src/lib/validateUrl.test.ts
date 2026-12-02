import { describe, expect, it } from 'vitest'
import { normalizeUrl } from './validateUrl'

describe('normalizeUrl', () => {
  it('adds https to bare domains', () => {
    expect(normalizeUrl('example.com')).toEqual({ ok: true, url: 'https://example.com/' })
  })
  it('keeps http and paths', () => {
    expect(normalizeUrl('http://example.com/a?b=1')).toEqual({ ok: true, url: 'http://example.com/a?b=1' })
  })
  it('trims whitespace', () => {
    expect(normalizeUrl('  example.com  ').ok).toBe(true)
  })
  it('rejects empty', () => {
    expect(normalizeUrl('  ')).toEqual({ ok: false, reason: 'empty' })
  })
  it('rejects javascript: and data: schemes', () => {
    expect(normalizeUrl('javascript:alert(1)')).toEqual({ ok: false, reason: 'protocol' })
    expect(normalizeUrl('data:text/html,hi')).toEqual({ ok: false, reason: 'protocol' })
    expect(normalizeUrl('ftp://example.com')).toEqual({ ok: false, reason: 'protocol' })
  })
  it('rejects garbage', () => {
    expect(normalizeUrl('hello world').ok).toBe(false)
    expect(normalizeUrl('nodots').ok).toBe(false)
  })
  it('accepts localhost with port and IPs', () => {
    expect(normalizeUrl('localhost:3000').ok).toBe(true)
    expect(normalizeUrl('192.168.1.1').ok).toBe(true)
  })
})
