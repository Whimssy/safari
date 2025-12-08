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
              Cities Ride - Driver
            </Link>
            <div className="ml-10 flex space-x-4">
              <Link
                to="/dashboard"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Dashboard
              </Link>
              <Link
                to="/offers"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Offers
              </Link>
              <Link
                to="/earnings"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                Earnings
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              to="/profile"
              className="text-sm text-gray-700 hover:text-primary-600"
            >
              {user?.name}
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

