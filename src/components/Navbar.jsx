import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'

export default function Navbar() {
  const navigate = useNavigate()

  function handleLogout() {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="Go to dashboard home">
          Go Business
        </Link>
        <nav className="navbar-nav" aria-label="Primary">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <button type="button" className="btn btn-primary btn-sm">
            Try for free
          </button>
          <button type="button" className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
            Log out
          </button>
        </nav>
      </div>
    </header>
  )
}
