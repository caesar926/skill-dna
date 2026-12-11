import { useLocation } from "react-router-dom"
export function useLoginUrl(apiBase) {
  const location = useLocation()

  
  const currentPath =
    location.pathname === "/results"
      ? "/"
      : location.pathname + location.search

  return `${apiBase}/auth/login?returnTo=${encodeURIComponent(currentPath)}`
}

export default useLoginUrl
