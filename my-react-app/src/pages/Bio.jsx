// Bio.jsx (repeat pattern for the others)
import { useNavigate } from 'react-router-dom'

export default function Bio() {
  const navigate = useNavigate()
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#000', color: '#fff',
      fontFamily: "'IBM Plex Mono', monospace", padding: '60px' }}>
      <button onClick={() => navigate('/')}
        style={{ background: 'none', border: '1px solid rgba(255,255,255,0.3)',
          color: '#fff', padding: '8px 16px', cursor: 'pointer',
          fontFamily: 'inherit', marginBottom: '40px' }}>
        ← back
      </button>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>bio</h1>
      <p style={{ opacity: 0.6 }}>Your band bio goes here.</p>
    </div>
  )
}