/* Draws the page to HTML at build time; scripts/prerender.js calls it once
   per page. */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { LocaleProvider } from './i18n/index.js'

export { copy } from './content/index.js'
export { APP, EMAIL } from './content/links.js'
export { LOCALES, PAGES, PATHS, dirOf } from './i18n/locale.js'

export function render(page) {
  return renderToString(
    <StrictMode>
      <LocaleProvider page={page}>
        <App />
      </LocaleProvider>
    </StrictMode>,
  )
}
