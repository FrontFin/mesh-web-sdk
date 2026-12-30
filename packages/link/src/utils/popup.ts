import { LinkStyle } from './types'
import { getLinkStyle, getLinkTheme, getNumber, LinkTheme } from './style'

const popupId = 'mesh-link-popup'
const backdropId = 'mesh-link-popup__backdrop'
const popupContentId = 'mesh-link-popup__popup-content'
const stylesId = 'mesh-link-popup__styles'
export const iframeId = 'mesh-link-popup__iframe'

// Link's page background, painted behind the safe-area padding so the inset
// strips read as part of Link rather than a gap onto the backdrop.
const LINK_BG_DARK = '#111318'
const LINK_BG_LIGHT = '#f7f8fc'

const mobileQuery = 'only screen and (max-width: 768px)'

const getMobileBackground = (theme?: LinkTheme) => {
  const bg = (color: string, query = mobileQuery) => `
  @media ${query} {
    #${popupContentId} {
      background: ${color};
    }
  }`
  if (theme === 'dark') return bg(LINK_BG_DARK)
  if (theme === 'light') return bg(LINK_BG_LIGHT)
  return (
    bg(LINK_BG_LIGHT) +
    bg(LINK_BG_DARK, `${mobileQuery} and (prefers-color-scheme: dark)`)
  )
}

// Inside the iframe `env(safe-area-inset-*)` is always 0, so only the host page
// can inset Link away from the status bar / home indicator of an edge-to-edge
// webview (mobile padding below). The insets are non-zero only when the host sets `viewport-fit=cover`;
// hosts that already inset their webview resolve them to 0, so nothing moves.
const getStylesContent = (style?: LinkStyle, theme?: LinkTheme) => `
  body {
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    right: 0;
    overflow: hidden;
  }

  #${popupId} {
    all: unset;
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    right: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    pointer-events: auto;
  }

  #${backdropId} {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    right: 0;
    z-index: 10000;
    background: black;
    opacity: ${getNumber(0.6, style?.io)};
  }

  #${popupContentId} {
    position: absolute;
    height: 80%;
    max-height: 710px;
    min-height: 685px;
    margin: auto;
    z-index: 10001;
    width: 30%;
    max-width: 430px;
    min-width: 380px;
    display: flex;
    flex-direction: column;
    border-radius: ${getNumber(24, style?.ir)}px;
    flex-grow: 1;
  }

  #${popupContentId} iframe {
    border: none;
    width: 100%;
    flex-grow: 1;
    border-radius: ${getNumber(24, style?.ir)}px;
  }

  @media ${mobileQuery} {
    #${popupContentId} {
      height: 100vh;
      width: 100vw;
      max-width: 100%;
      min-width: 100%;
      max-height: 100%;
      min-height: 100%;
      border-radius: 0px;
      box-sizing: border-box;
      padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px)
        env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
    }

    #${popupContentId} iframe {
      border-radius: 0px;
    }
  }

${getMobileBackground(theme)}

  @media only screen and (max-height: 710px) {
    #${popupContentId} {
      max-height: 100%;
      min-height: 100%;
    }
  }
`

export function buildIframeAllowPolicy(origin: string): string {
  return `clipboard-read *; clipboard-write *; camera ${origin}; microphone ${origin}`
}

export function removePopup(): void {
  const existingPopup = window.document.getElementById(popupId)
  existingPopup?.parentElement?.removeChild(existingPopup)

  const existingStyles = window.document.getElementById(stylesId)
  existingStyles?.parentElement?.removeChild(existingStyles)
}

export function addPopup(iframeLink: string): void {
  removePopup()

  const styleElement = document.createElement('style')
  styleElement.id = stylesId
  const style = getLinkStyle(iframeLink)
  styleElement.textContent = getStylesContent(style, getLinkTheme(iframeLink))
  window.document.head.appendChild(styleElement)

  const popupRootElement = document.createElement('div')
  popupRootElement.id = popupId
  // A react-aria modal on the host page would otherwise pull focus back out of
  // the Link iframe. react-aria leaves elements with this attribute alone.
  popupRootElement.dataset.reactAriaTopLayer = 'true'
  const popupBackdropElement = document.createElement('div')
  popupBackdropElement.id = backdropId
  popupRootElement.appendChild(popupBackdropElement)
  const popupContentElement = document.createElement('div')
  popupContentElement.id = popupContentId
  const iframeElement = document.createElement('iframe')
  iframeElement.id = iframeId
  iframeElement.src = iframeLink
  iframeElement.allow = buildIframeAllowPolicy(new URL(iframeLink).origin)
  popupContentElement.appendChild(iframeElement)
  popupRootElement.appendChild(popupContentElement)
  window.document.body.appendChild(popupRootElement)
}
