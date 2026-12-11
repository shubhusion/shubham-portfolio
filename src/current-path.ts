let prerenderPath = '/'

/** Set by the build-time prerenderer so server-rendered links point at the right route. */
export function setPrerenderPath(path: string) {
  prerenderPath = path
}

export function getCurrentPath() {
  if (typeof window !== 'undefined') return window.location.pathname
  return prerenderPath
}
