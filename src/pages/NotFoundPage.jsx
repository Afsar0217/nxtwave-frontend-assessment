import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <p>Page not found</p>
      <Link to="/" className="back-link" aria-label="Back to dashboard">
        Back to dashboard
      </Link>
    </div>
  )
}
