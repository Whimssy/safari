import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import { mockApi } from '../services/mockApi'
import { formatCurrency, formatDistance, formatETA, getStatusColor } from '@cities-ride/shared'

export default function ActiveRidePage() {
  const { rideId } = useParams<{ rideId: string }>()
  const navigate = useNavigate()

  const { data: ride, refetch } = useQuery({
    queryKey: ['ride', rideId],
    queryFn: () => mockApi.getRide(rideId!),
    enabled: !!rideId,
    refetchInterval: 3000,
  })

  const arrivedMutation = useMutation({
    mutationFn: () => mockApi.markArrived(rideId!),
    onSuccess: () => {
      refetch()
    },
  })

  const startMutation = useMutation({
    mutationFn: () => mockApi.startRide(rideId!),
    onSuccess: () => {
      refetch()
    },
  })

  const completeMutation = useMutation({
    mutationFn: () => mockApi.completeRide(rideId!),
    onSuccess: () => {
      navigate('/dashboard')
    },
  })

  if (!ride) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-lg">Loading ride details...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Active Ride</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ride.status)}`}>
              {ride.status.replace('_', ' ').toUpperCase()}
            </span>
          </div>

          {/* Map placeholder */}
          <div className="bg-gray-200 h-64 rounded-lg mb-6 flex items-center justify-center">
            <div className="text-center text-gray-500">📍 Navigation Map</div>
          </div>

          {/* Ride Details */}
          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">Pickup</div>
                <div className="font-medium">{ride.origin.address || 'Nairobi, Kenya'}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Destination</div>
                <div className="font-medium">{ride.destination.address || 'Destination, Kenya'}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <div className="text-sm text-gray-600">Distance</div>
                <div className="font-semibold">{formatDistance(ride.distance_km)}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">ETA</div>
                <div className="font-semibold">{formatETA(ride.eta_minutes)}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Total Fare</div>
                <div className="font-semibold">{formatCurrency(ride.price_total)}</div>
              </div>
            </div>
          </div>

          {/* Status Messages */}
          {ride.status === 'accepted' && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded">
              <p className="text-blue-800">Navigate to pickup location. Tap "I've Arrived" when you reach the passenger.</p>
            </div>
          )}

          {ride.status === 'arrived' && (
            <div className="mb-4 p-4 bg-orange-50 border border-orange-200 rounded">
              <p className="text-orange-800 font-semibold">You've arrived! Waiting for passenger to board.</p>
              <p className="text-orange-700 text-sm mt-1">Once passenger is in the vehicle, tap "Start Trip" to begin the ride.</p>
            </div>
          )}

          {ride.status === 'en_route' && (
            <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded">
              <p className="text-purple-800">Trip in progress. Navigate to destination.</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-4">
            {ride.status === 'accepted' && (
              <Button
                onClick={() => arrivedMutation.mutate()}
                isLoading={arrivedMutation.isPending}
                className="flex-1"
                variant="primary"
              >
                I've Arrived
              </Button>
            )}
            
            {ride.status === 'arrived' && (
              <Button
                onClick={() => startMutation.mutate()}
                isLoading={startMutation.isPending}
                className="flex-1"
                variant="primary"
              >
                Start Trip
              </Button>
            )}
            
            {ride.status === 'en_route' && (
              <Button
                onClick={() => completeMutation.mutate()}
                isLoading={completeMutation.isPending}
                className="flex-1"
                variant="primary"
              >
                Complete Ride
              </Button>
            )}
            
            <Button
              variant="outline"
              onClick={() => navigate('/dashboard')}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

