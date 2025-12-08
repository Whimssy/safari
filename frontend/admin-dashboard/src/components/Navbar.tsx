import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from './Button'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary-600">
              Cities Ride - Admin
            </Link>
            <div className="ml-10 flex space-x-4">
              <Link
                to="/"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Dashboard
              </Link>
              <Link
                to="/drivers"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Drivers
              </Link>
              <Link
                to="/rides"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Rides
              </Link>
              <Link
                to="/pricing"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Pricing
              </Link>
              <Link
                to="/disputes"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Disputes
              </Link>
              <Link
                to="/analytics"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Analytics
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-700">{user?.name}</span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

