import { useQuery, useMutation } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import { mockApi } from '../services/mockApi'
import { formatCurrency, formatRating } from '@cities-ride/shared'

export default function DashboardPage() {
  const { data: profile, refetch: refetchProfile } = useQuery({
    queryKey: ['driverProfile'],
    queryFn: () => mockApi.getDriverProfile(),
  })

  const { data: activeRide } = useQuery({
    queryKey: ['activeRide'],
    queryFn: () => mockApi.getActiveRide(),
    refetchInterval: 3000,
  })

  const { data: earningsSummary } = useQuery({
    queryKey: ['earningsSummary'],
    queryFn: () => mockApi.getEarningsSummary(),
  })

  const { data: offersCount } = useQuery({
    queryKey: ['offers'],
    queryFn: () => mockApi.getOffers(),
    refetchInterval: profile?.availability_status === 'online' ? 3000 : false, // Poll every 3 seconds when online
    enabled: profile?.availability_status === 'online', // Only fetch when online
  })

  const updateAvailabilityMutation = useMutation({
    mutationFn: (status: 'online' | 'offline') => mockApi.updateAvailability(status),
    onSuccess: () => {
      // Refetch profile and offers
      refetchProfile()
    },
  })

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    )
  }

  const isOnline = profile.availability_status === 'online'
  const isOnRide = profile.availability_status === 'on_ride'

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back!</p>
        </div>

        {/* Availability Toggle */}
        <div className={`rounded-lg shadow-md p-6 mb-6 ${
          isOnline ? 'bg-green-50 border-2 border-green-200' : 'bg-white'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-lg font-semibold">Availability Status</h3>
                {isOnline && (
                  <span className="px-2 py-1 bg-green-500 text-white text-xs font-medium rounded-full animate-pulse">
                    ONLINE
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {isOnRide 
                  ? 'Currently on a ride' 
                  : isOnline 
                    ? `You are online and receiving offers${offersCount && offersCount.length > 0 ? ` • ${offersCount.length} offer${offersCount.length > 1 ? 's' : ''} available` : ''}` 
                    : 'You are offline - go online to receive ride offers'}
              </p>
            </div>
            <Button
              variant={isOnline ? 'danger' : 'primary'}
              onClick={() => updateAvailabilityMutation.mutate(isOnline ? 'offline' : 'online')}
              disabled={isOnRide || updateAvailabilityMutation.isPending}
            >
              {isOnline ? 'Go Offline' : 'Go Online'}
            </Button>
          </div>
        </div>

        {/* Active Ride */}
        {activeRide && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-blue-900">Active Ride</h3>
                <p className="text-blue-700 mt-1">
                  Ride to {activeRide.destination.address || 'Destination'}
                </p>
              </div>
              <Link to={`/ride/${activeRide.id}`}>
                <Button variant="primary">View Ride</Button>
              </Link>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-sm text-gray-600 mb-1">Rating</div>
            <div className="text-3xl font-bold">{formatRating(profile.rating_avg)}</div>
            <div className="text-sm text-gray-500 mt-1">{profile.rating_count} reviews</div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-sm text-gray-600 mb-1">Today's Earnings</div>
            <div className="text-3xl font-bold text-primary-600">
              {earningsSummary ? formatCurrency(earningsSummary.today) : formatCurrency(0)}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-sm text-gray-600 mb-1">Total Earnings</div>
            <div className="text-3xl font-bold text-green-600">
              {formatCurrency(profile.earnings_total)}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/offers" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-2">View Ride Offers</h3>
            <p className="text-gray-600 text-sm">See available ride requests in your area</p>
          </Link>

          <Link to="/earnings" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-2">View Earnings</h3>
            <p className="text-gray-600 text-sm">Check your earnings history and analytics</p>
          </Link>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

