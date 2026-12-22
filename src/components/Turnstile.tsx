import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    turnstile?: {
      render: (el: string | HTMLElement, options: Record<string, unknown>) => string
      remove?: (id: string) => void
    }
  }
}

export function Turnstile({ onToken }:{onToken:(token:string)=>void}) {
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined
  const node = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)

  useEffect(() => {
    if (!siteKey) return
    let active=true
    const render = () => {
      if (!active || !window.turnstile || !node.current || widgetId.current) return
      widgetId.current = window.turnstile.render(node.current, {
        sitekey: siteKey,
        theme: 'dark',
        callback: (token: string) => {if(active) onToken(token)},
        'expired-callback': () => {if(active) onToken('')},
        'error-callback': () => {if(active) onToken('')},
      })
    }
    let script=document.querySelector('script[data-tagsense-turnstile]') as HTMLScriptElement | null
    if(!script) {
      script=document.createElement('script')
      script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async=true; script.defer=true; script.dataset.tagsenseTurnstile='true'; document.head.appendChild(script)
    }
    script.addEventListener('load',render)
    render()
    return () => {
      active=false
      script?.removeEventListener('load',render)
      if(widgetId.current) window.turnstile?.remove?.(widgetId.current)
      widgetId.current=null
    }
  }, [siteKey, onToken])

  if (!siteKey) return null
  return <div ref={node}/>
}
