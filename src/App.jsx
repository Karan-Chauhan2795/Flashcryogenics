import './App.css'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import LoadingScreen from './Components/LoadingScreen/LoadingScreen'
import ScrollToTop from './Components/ScrollToTop/ScrollToTop'

// Lazy load all components including Navbar
const Navbar = lazy(() => import('./Components/Navbar/Navbar'))

// Lazy load page components
const Home = lazy(() => import('./Pages/Home/Home'))
const About = lazy(() => import('./Pages/About/About'))
const Contact = lazy(() => import('./Pages/Contact/Contact'))
const Product = lazy(() => import('./Pages/Product/Product'))
const Items = lazy(() => import('./Pages/Items/Items'))
const SolutionDetail = lazy(() => import('./Pages/SolutionDetail/SolutionDetail'))

function App() {
  return (
    <>
      <div className='main'>
        <HashRouter>
          <ScrollToTop />
          <Suspense fallback={<LoadingScreen message="Loading navigation..." />}>
            <Navbar />
          </Suspense>
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/product" element={<Product />} />
              <Route path="/items/:id" element={<Items />} />
              <Route path="/solutions/:solutionSlug" element={<SolutionDetail />} />
            </Routes>
          </Suspense>
        </HashRouter>
      </div>
    </>
  )
}

export default App
