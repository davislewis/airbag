import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const ISLANDS = [
  { label: 'bio',    path: '/bio',    x: 15, y: 18, ox: 0 },
  { label: 'music',  url: 'https://open.spotify.com/artist/3sXEXsaQfidL7HYPgK7knZ',  x: 50, y: 16, ox: 1, external: true},
  { label: 'photos', path: '/photos', x: 15, y: 75, ox: 2 },
  { label: 'shows',  path: '/shows',  x: 80, y: 18, ox: 3 },
  { label: 'instagram',  url: 'https://www.instagram.com/airbag.band/',  x: 50, y: 80, ox: 4, external: true},
  { label: 'contact',  href: 'mailto:airbagathens@gmail.com',  x: 80, y: 80, ox: 5},
]

function Island({ label, path, url, external, x, y, ox }) {
  const ref = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    let raf
    const animate = () => {
      const t = performance.now() * 0.0004
      const dx = Math.sin(t + ox * 1.7) * 3
      const dy = Math.cos(t * 0.8 + ox * 1.3) * 2
      if (ref.current) {
        ref.current.style.left = `${x + dx}%`
        ref.current.style.top  = `${y + dy}%`
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [x, y, ox])

  return (
    <div
      ref={ref}
      onClick={() => {
        if (external) {
            window.open(url, '_blank')
        } else {
            navigate(path)
        }
        }}
      style={{
        position: 'fixed',
        transform: 'translate(-50%, -50%)',
        cursor: 'pointer',
        zIndex: 10,
        padding: '10px 20px',
        border: '1px solid rgba(255,255,255,0.25)',
        borderRadius: '4px',
        background: 'rgba(0,0,0,0.35)',
        backdropFilter: 'blur(6px)',
        color: 'white',
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '14px',
        letterSpacing: '0.15em',
        textTransform: 'lowercase',
        transition: 'border-color 0.2s, background 0.2s',
        userSelect: 'none',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(255,0,122,0.8)'
        e.currentTarget.style.background = 'rgba(255,0,122,0.15)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
        e.currentTarget.style.background = 'rgba(0,0,0,0.35)'
      }}
    >
      {label}
    </div>
  )
}

export default function FloatingIslands() {
  return (
    <>
      {ISLANDS.map(island => (
        <Island key={island.path} {...island} />
      ))}
    </>
  )
}