import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import { mockApi } from '../services/mockApi'
import { formatCurrency, formatDistance, formatRating } from '@cities-ride/shared'
import type { RideOffer } from '@cities-ride/shared'

export default function OffersPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: profile } = useQuery({
    queryKey: ['driverProfile'],
    queryFn: () => mockApi.getDriverProfile(),
  })

  const { data: offers, refetch } = useQuery({
    queryKey: ['offers'],
    queryFn: () => mockApi.getOffers(),
    refetchInterval: profile?.availability_status === 'online' ? 3000 : false, // Poll every 3 seconds when online
    enabled: profile?.availability_status === 'online', // Only fetch when online
  })

  const acceptMutation = useMutation({
    mutationFn: (rideId: string) => mockApi.acceptOffer(rideId),
    onSuccess: (ride) => {
      navigate(`/ride/${ride.id}`)
    },
  })

  const rejectMutation = useMutation({
    mutationFn: (rideId: string) => mockApi.rejectOffer(rideId),
    onSuccess: () => {
      refetch()
      queryClient.invalidateQueries({ queryKey: ['offers'] })
    },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Ride Offers</h1>
          {profile?.availability_status === 'online' && (
            <span className="px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full">
              Online • {offers?.length || 0} offer{offers?.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
        
        {profile?.availability_status !== 'online' ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg shadow-md p-12 text-center">
            <p className="text-yellow-800 font-semibold mb-2">You are currently offline</p>
            <p className="text-yellow-700 mb-4">Go online to start receiving ride offers.</p>
            <Link to="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
          </div>
        ) : !offers || offers.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 mb-2">No ride offers available at the moment.</p>
            <p className="text-sm text-gray-500">You're online and ready to receive offers. New offers will appear here automatically.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {offers.map((offer: RideOffer) => (
              <div
                key={offer.ride_id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <div>
                        <div className="font-semibold text-lg">{offer.passenger_name}</div>
                        <div className="text-sm text-gray-600">
                          ⭐ {formatRating(offer.passenger_rating)} rating
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-600">From</div>
                        <div className="font-medium">{offer.origin.address}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">To</div>
                        <div className="font-medium">{offer.destination.address}</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Distance</div>
                        <div className="font-semibold">{formatDistance(offer.distance_km)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Base Fare</div>
                        <div className="font-semibold">{formatCurrency(offer.driver_base_fare)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Total Fare</div>
                        <div className="font-semibold text-primary-600 text-lg">
                          {formatCurrency(offer.estimated_fare)}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-6 flex flex-col space-y-2">
                    <Button
                      onClick={() => acceptMutation.mutate(offer.ride_id)}
                      isLoading={acceptMutation.isPending}
                      disabled={rejectMutation.isPending}
                    >
                      Accept
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => rejectMutation.mutate(offer.ride_id)}
                      isLoading={rejectMutation.isPending}
                      disabled={acceptMutation.isPending}
                    >
                      Reject
                    </Button>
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

