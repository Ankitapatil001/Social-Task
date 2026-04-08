import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../styles/Layout.css'

export default function Layout({ children }) {
  const location = useLocation()

  // Define Admin pages where the user Navbar should be hidden
  const isAdminPage = ['/dashboard', '/users', '/posts', '/reports'].includes(location.pathname) || location.pathname.startsWith('/admin')

  return (
    <div className="layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isAdminPage && <Navbar />}
      <main className="layout-content" style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  )
}