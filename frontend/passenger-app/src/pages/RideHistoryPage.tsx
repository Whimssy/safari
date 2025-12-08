import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { mockApi } from '../services/mockApi'
import { formatCurrency, formatDateTime, getStatusColor } from '@cities-ride/shared'

export default function RideHistoryPage() {
  const { data: rides, isLoading } = useQuery({
    queryKey: ['rides'],
    queryFn: () => mockApi.getRides(),
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-lg">Loading ride history...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Ride History</h1>
        
        {!rides || rides.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 mb-4">You haven't taken any rides yet.</p>
            <Link to="/book" className="text-primary-600 hover:text-primary-700 font-medium">
              Book your first ride →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {rides.map((ride) => (
              <div
                key={ride.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ride.status)}`}>
                        {ride.status.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className="text-sm text-gray-500">{formatDateTime(ride.created_at)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <div className="text-sm text-gray-600">From</div>
                        <div className="font-medium">{ride.origin.address || 'Nairobi, Kenya'}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">To</div>
                        <div className="font-medium">{ride.destination.address || 'Destination, Kenya'}</div>
                      </div>
                    </div>
                    
                    {/* Driver Information */}
                    {ride.driver_id && ride.driver_name && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="flex items-center space-x-4">
                          <div className="flex-1">
                            <div className="text-sm text-gray-600">Driver</div>
                            <div className="font-medium text-primary-600">{ride.driver_name}</div>
                          </div>
                          {ride.driver_location && (
                            <div className="flex-1">
                              <div className="text-sm text-gray-600">Driver Location</div>
                              <div className="font-medium text-gray-700">
                                {ride.driver_location.address || `${ride.driver_location.lat.toFixed(4)}, ${ride.driver_location.lng.toFixed(4)}`}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">
                      {formatCurrency(ride.price_total)}
                    </div>
                    <Link
                      to={`/ride/${ride.id}`}
                      className="text-sm text-primary-600 hover:text-primary-700 mt-2 inline-block"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

