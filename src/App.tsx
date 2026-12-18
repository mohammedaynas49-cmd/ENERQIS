import { Route, Routes } from 'react-router-dom'
import { TextsProvider } from './components/TextsContext'
import { PagesProvider } from './components/PagesContext'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { BackToTop, ScrollToTop, WhatsAppButton } from './components/layout/FloatingActions'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Expertises } from './pages/Expertises'
import { ExpertiseDetail } from './pages/ExpertiseDetail'
import { Services } from './pages/Services'
import { References } from './pages/References'
import { Formation } from './pages/Formation'
import { Actualites } from './pages/Actualites'
import { ArticleDetail } from './pages/ArticleDetail'
import { Contact } from './pages/Contact'
import { Admin } from './pages/Admin'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <TextsProvider>
    <PagesProvider>
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
      >
        Aller au contenu principal
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="contenu" className="flex-1 pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/expertises" element={<Expertises />} />
          <Route path="/expertises/:slug" element={<ExpertiseDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/references" element={<References />} />
          <Route path="/formation" element={<Formation />} />
          <Route path="/actualites" element={<Actualites />} />
          <Route path="/actualites/:slug" element={<ArticleDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
    </PagesProvider>
    </TextsProvider>
  )
}
