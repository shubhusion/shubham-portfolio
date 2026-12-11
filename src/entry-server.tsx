import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { setPrerenderPath } from './current-path'
import AarthikSetuPage from './pages/AarthikSetu'
import KarumPage from './pages/Karum'
import LumenslatePage from './pages/Lumenslate'
import MaintixPage from './pages/Maintix'
import OkuvuPage from './pages/Okuvu'
import PrentlinePage from './pages/Prentline'

const routes: Record<string, () => ReactElement> = {
  '/': App,
  '/prentline': PrentlinePage,
  '/karum': KarumPage,
  '/maintix': MaintixPage,
  '/okuvu': OkuvuPage,
  '/lumenslate': LumenslatePage,
  '/aarthik-setu': AarthikSetuPage,
}

export const routePaths = Object.keys(routes)

export function render(path: string) {
  const Page = routes[path]
  if (!Page) throw new Error(`Unknown prerender route: ${path}`)
  setPrerenderPath(path)
  return renderToString(<Page />)
}
