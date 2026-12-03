import { useState } from 'react'
import { Agentation } from 'agentation'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProductSections from './components/ProductSections'
import ActionModal from './components/ActionModal'

export default function App() {
  const [modalMode, setModalMode] = useState(null)

  return (
    <div className="min-h-screen bg-[#080608] text-[#FAF7F8]">
      <Navbar onOpenModal={(mode) => setModalMode(mode)} />
      <main>
        <HeroSection />
        <ProductSections onOpenModal={(mode) => setModalMode(mode)} />
      </main>
      <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      {import.meta.env.DEV && <Agentation />}
    </div>
  )
}
