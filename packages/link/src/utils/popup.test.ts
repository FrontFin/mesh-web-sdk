import { addPopup, removePopup } from './popup'

describe('Popup tests', () => {
  test('addPopup should add correct popup', () => {
    const link = 'https://some.domain?link_style=eyJpciI6IDIsICJpbyI6IDAuOH0='
    addPopup(link)

    const stylesElement = document.getElementById('mesh-link-popup__styles')
    expect(stylesElement).toBeTruthy()
    expect(stylesElement).toMatchSnapshot()

    const popupElement = document.getElementById('mesh-link-popup')
    expect(popupElement).toBeTruthy()
    expect(popupElement?.getAttribute('data-react-aria-top-layer')).toBe('true')

    const iframeElement = document.getElementById('mesh-link-popup__iframe')
    expect(iframeElement).toBeTruthy()
    expect(iframeElement?.attributes.getNamedItem('src')?.nodeValue).toBe(link)
    expect((iframeElement as HTMLIFrameElement).allow).toContain(
      'camera https://some.domain'
    )
    expect((iframeElement as HTMLIFrameElement).allow).toContain(
      'microphone https://some.domain'
    )
  })

  test('addPopup when popup already added should replace popup', () => {
    addPopup('http://localhost/1')
    addPopup('http://localhost/2')

    const stylesElement = document.getElementById('mesh-link-popup__styles')
    expect(stylesElement).toBeTruthy()

    const popupElement = document.getElementById('mesh-link-popup')
    expect(popupElement).toBeTruthy()

    const iframeElement = document.getElementById('mesh-link-popup__iframe')
    expect(iframeElement).toBeTruthy()
    expect(iframeElement?.attributes.getNamedItem('src')?.nodeValue).toBe(
      'http://localhost/2'
    )
  })

  test('removePopup should remove popup', () => {
    addPopup('http://localhost/1')
    removePopup()

    const stylesElement = document.getElementById('mesh-link-popup__styles')
    expect(stylesElement).toBeFalsy()

    const popupElement = document.getElementById('mesh-link-popup')
    expect(popupElement).toBeFalsy()

    const iframeElement = document.getElementById('mesh-link-popup__iframe')
    expect(iframeElement).toBeFalsy()
  })

  describe('full-screen (mobile) safe-area insets', () => {
    const css = (link: string) => {
      addPopup(link)
      return (
        document.getElementById('mesh-link-popup__styles')?.textContent ?? ''
      )
    }
    const mobileBlock = (text: string) =>
      text.slice(text.indexOf('@media only screen and (max-width: 768px) {'))

    test('pads the mobile container by the host safe-area insets', () => {
      const text = mobileBlock(css('https://some.domain'))
      expect(text).toContain('box-sizing: border-box;')
      for (const side of ['top', 'right', 'bottom', 'left']) {
        expect(text).toContain(`env(safe-area-inset-${side}, 0px)`)
      }
    })

    test('does not pad the desktop modal', () => {
      const text = css('https://some.domain')
      const desktop = text.slice(0, text.indexOf('@media'))
      expect(desktop).not.toContain('safe-area-inset')
      expect(desktop).not.toContain('background: #')
    })

    test('dark theme paints the inset area dark only', () => {
      const text = css('https://some.domain?th=dark')
      expect(text).toContain('background: #111318;')
      expect(text).not.toContain('#f7f8fc')
      expect(text).not.toContain('prefers-color-scheme')
    })

    test('backup widget theme param is honoured', () => {
      const text = css('https://some.domain?theme=dark')
      expect(text).toContain('background: #111318;')
      expect(text).not.toContain('#f7f8fc')
    })

    test('light theme paints the inset area light only', () => {
      const text = css('https://some.domain?th=light')
      expect(text).toContain('background: #f7f8fc;')
      expect(text).not.toContain('#111318')
      expect(text).not.toContain('prefers-color-scheme')
    })

    test.each(['https://some.domain?th=system', 'https://some.domain'])(
      'system/unset theme follows prefers-color-scheme (%s)',
      link => {
        const text = css(link)
        expect(text).toContain('background: #f7f8fc;')
        expect(text).toContain(
          '@media only screen and (max-width: 768px) and (prefers-color-scheme: dark)'
        )
        expect(text).toContain('background: #111318;')
      }
    )
  })
})
