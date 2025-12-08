import { useQuery } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import { mockApi } from '../services/mockApi'
import { formatPhoneNumber, formatDate } from '@cities-ride/shared'

export default function ProfilePage() {
  const { user } = useAuth()
  const { data: profile } = useQuery({
    queryKey: ['driverProfile'],
    queryFn: () => mockApi.getDriverProfile(),
  })

  if (!user || !profile) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <div className="text-lg font-medium">{user.name}</div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <div className="text-lg">{formatPhoneNumber(user.phone)}</div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">License Number</label>
            <div className="text-lg">{profile.license_no}</div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Onboarding Status</label>
            <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              {profile.onboarding_status.toUpperCase()}
            </span>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
            <div className="text-lg">⭐ {profile.rating_avg.toFixed(1)} ({profile.rating_count} reviews)</div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Total Earnings</label>
            <div className="text-lg font-semibold text-green-600">KES {profile.earnings_total.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

