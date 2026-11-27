import { createContext, useContext, useEffect, useMemo } from 'react'
import { PAGES, applyDocumentLocale, dirOf } from './locale.js'
import { copy } from '../content/index.js'

const Ctx = createContext(null)

/**
 * The page (a key of PAGES) decides the language and the copy; switching
 * language is a link to the other page.
 */
export function LocaleProvider({ page, children }) {
  const { locale } = PAGES[page]

  const value = useMemo(() => ({ page, locale, dir: dirOf(locale), t: copy[page] }), [page, locale])

  useEffect(() => {
    applyDocumentLocale(locale, value.t.meta)
  }, [locale, value.t])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLocale() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useLocale must be used inside <LocaleProvider>')
  return v
}

/** Shorthand for the common case of only wanting the page copy. */
export const useCopy = () => useLocale().t
