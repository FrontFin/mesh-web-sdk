import { LinkStyle } from './types'

export function getLinkStyle(url: string): LinkStyle | undefined {
  try {
    const params = new URLSearchParams(new URL(url).search)
    const style = params.get('link_style')
    return style && JSON.parse(window.atob(style))
  } catch (e) {
    return undefined
  }
}

export function getNumber(def: number, value?: number): number {
  return value !== undefined ? value : def
}

export type LinkTheme = 'dark' | 'light' | 'system'

/**
 * The Link UI theme carried in the iframe URL: `th` on Link URLs (the host's
 * `theme` option, or minted into the token), `theme` on backup widget URLs.
 * Anything else is `undefined`.
 */
export function getLinkTheme(url: string): LinkTheme | undefined {
  try {
    const params = new URL(url).searchParams
    const th = params.get('th') ?? params.get('theme')
    return th === 'dark' || th === 'light' || th === 'system' ? th : undefined
  } catch (e) {
    return undefined
  }
}
