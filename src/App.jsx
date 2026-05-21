import './styles/globals.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import WritingDetail from './pages/WritingDetail.jsx'
import MusingDetail from './pages/MusingDetail.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/writing/:slug" element={<WritingDetail />} />
          <Route path="/musings/:slug" element={<MusingDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
