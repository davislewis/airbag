import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Bio from './pages/Bio'
//import Music from './pages/Music'
//import Photos from './pages/Photos'
//import Shows from './pages/Shows'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bio" element={<Bio />} />
      {/*
      <Route path="/music" element={<Music />} />
      <Route path="/photos" element={<Photos />} />
      <Route path="/shows" element={<Shows />} />
      */}
    </Routes>
  )
}

export default App