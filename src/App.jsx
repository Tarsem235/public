import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Services from './components/Services/Services.jsx'
import Contact from './components/Contact/Contact.jsx'
import HomePage from './pages/HomePage/HomePage.jsx'
import AboutPage from './pages/AboutPage/AboutPage.jsx'
import './pages/HomePage/HomePage.css'

function App() {
  const Shell = ({ children }) => (
    <div className="backend-portfolio-home-page">
      <Header />
      <main className="backend-portfolio-home">{children}</main>
    </div>
  )

  return (
    <Routes>
      <Route path="/" element={<Shell><HomePage /><AboutPage/><Services /><Contact /></Shell>} />
      <Route path="/about" element={<Shell><AboutPage /></Shell>} />
      <Route path="/skills" element={<Shell><Services /></Shell>} />
      <Route path="/projects" element={<Shell><AboutPage /></Shell>} />
      <Route path="/contact" element={<Shell><Contact /></Shell>} />
    </Routes>
  )
}

export default App
