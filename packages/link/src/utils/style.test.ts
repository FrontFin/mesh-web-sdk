import { getLinkStyle, getLinkTheme, getNumber } from './style'

describe('Test style utils', () => {
  test('verify function returns a style object', () => {
    const link = 'https://some.domain?link_style=eyJpciI6IDI0LCAiaW8iOiAwLjF9'
    const received = getLinkStyle(link)
    expect(received).toEqual({ ir: 24, io: 0.1 })
  })

  test('verify function returns nothing on missing query param', () => {
    const link = 'https://some.domain?other=12'
    const received = getLinkStyle(link)
    expect(received).toBeNull()
  })

  test('verify function returns nothing on wrong encoded value', () => {
    const link = 'https://some.domain?link_style=eyJpciI6IDI0LCAiaW8iOiAwL'
    const received = getLinkStyle(link)
    expect(received).toBeUndefined()
  })

  test('verify function returns nothing on empty link', () => {
    const link = ''
    const received = getLinkStyle(link)
    expect(received).toBeUndefined()
  })

  test('verify function returns correct number', () => {
    expect(getNumber(10, 11)).toBe(11)
    expect(getNumber(10, undefined)).toBe(10)
    expect(getNumber(1, 0)).toBe(0)
  })

  test('getLinkTheme reads the th param', () => {
    expect(getLinkTheme('https://some.domain?th=dark')).toBe('dark')
    expect(getLinkTheme('https://some.domain?th=light')).toBe('light')
    expect(getLinkTheme('https://some.domain?th=system')).toBe('system')
  })

  test('getLinkTheme falls back to the backup widget theme param', () => {
    expect(getLinkTheme('https://some.domain?theme=dark')).toBe('dark')
    expect(getLinkTheme('https://some.domain?theme=light')).toBe('light')
    expect(getLinkTheme('https://some.domain?th=light&theme=dark')).toBe(
      'light'
    )
  })

  test('getLinkTheme ignores missing, unknown and unparsable values', () => {
    expect(getLinkTheme('https://some.domain')).toBeUndefined()
    expect(getLinkTheme('https://some.domain?th=blue')).toBeUndefined()
    expect(getLinkTheme('')).toBeUndefined()
  })
})
