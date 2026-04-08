import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer" style={{ padding: '20px', background: '#fff', borderTop: '1px solid #ddd', marginTop: 'auto' }}>
      <div className="footer-content" style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="footer-links" style={{ display: 'flex', gap: '15px' }}>
          <Link to="/about">About Us</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div className="social-icons" style={{ display: 'flex', gap: '15px' }}>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">📱 Facebook</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">🐦 Twitter</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">📸 Instagram</a>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '10px', color: '#666', fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} SocialConnect. All rights reserved.
      </div>
    </footer>
  )
}