import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import { mockApi } from '../services/mockApi'
import { formatCurrency, formatDistance, formatETA, getStatusColor } from '@cities-ride/shared'
import type { Ride } from '@cities-ride/shared'

export default function ActiveRidePage() {
  const { rideId } = useParams<{ rideId: string }>()
  const navigate = useNavigate()
  const [driverLocation, setDriverLocation] = useState({ lat: -1.2921, lng: 36.8219 })

  const { data: ride, refetch } = useQuery({
    queryKey: ['ride', rideId],
    queryFn: () => mockApi.getRide(rideId!),
    enabled: !!rideId,
    refetchInterval: 3000, // Poll every 3 seconds
  })

  const cancelMutation = useMutation({
    mutationFn: () => mockApi.cancelRide(rideId!),
    onSuccess: () => {
      navigate('/history')
    },
  })

  // Simulate driver location updates and arrival notification
  useEffect(() => {
    if (!ride || ride.status === 'completed' || ride.status === 'canceled') return

    const interval = setInterval(() => {
      // Simulate driver moving towards destination
      setDriverLocation((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }))
    }, 2000)

    // Show browser notification when driver arrives
    if (ride.status === 'arrived' && ride.arrived_at) {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Driver Has Arrived!', {
          body: `${ride.driver_name || 'Your driver'} has arrived at your pickup location.`,
          icon: '/vite.svg',
        })
      } else if ('Notification' in window && Notification.permission !== 'denied') {
        Notification.requestPermission().then((permission) => {
          if (permission === 'granted') {
            new Notification('Driver Has Arrived!', {
              body: `${ride.driver_name || 'Your driver'} has arrived at your pickup location.`,
              icon: '/vite.svg',
            })
          }
        })
      }
    }

    return () => clearInterval(interval)
  }, [ride])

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
          <div className={`h-64 rounded-lg mb-6 flex items-center justify-center ${
            ride.status === 'arrived' ? 'bg-orange-100 border-2 border-orange-300' : 'bg-gray-200'
          }`}>
            <div className="text-center">
              {ride.status === 'arrived' ? (
                <>
                  <div className="text-4xl mb-2">🚗</div>
                  <div className="text-orange-800 font-bold text-lg mb-1">Driver Has Arrived!</div>
                  <div className="text-sm text-orange-700">Please proceed to your pickup location</div>
                </>
              ) : (
                <>
                  <div className="text-gray-500 mb-2">📍 Map View</div>
                  <div className="text-sm text-gray-400">
                    Driver Location: {driverLocation.lat.toFixed(4)}, {driverLocation.lng.toFixed(4)}
                  </div>
                </>
              )}
            </div>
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
            
            {/* Driver Information */}
            {ride.driver_id && ride.driver_name && (
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-primary-700 font-medium mb-1">Driver</div>
                    <div className="font-semibold text-primary-900">{ride.driver_name}</div>
                  </div>
                  {ride.driver_location && (
                    <div>
                      <div className="text-sm text-primary-700 font-medium mb-1">Coming From</div>
                      <div className="font-semibold text-primary-900">
                        {ride.driver_location.address || 'Nairobi CBD'}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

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

          {/* Price Breakdown */}
          <div className="border-t pt-4 mb-6">
            <h3 className="font-semibold mb-3">Price Breakdown</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Driver Base Fare</span>
                <span>{formatCurrency(ride.price_breakdown.driver_base_fare)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pickup Fee</span>
                <span>{formatCurrency(ride.price_breakdown.pickup_fee)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Service Fee</span>
                <span>{formatCurrency(ride.price_breakdown.service_fee)}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-4">
            {ride.status !== 'completed' && ride.status !== 'canceled' && (
              <>
                <Button
                  variant="danger"
                  onClick={() => cancelMutation.mutate()}
                  isLoading={cancelMutation.isPending}
                >
                  Cancel Ride
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/history')}
                >
                  View History
                </Button>
              </>
            )}
            {ride.status === 'completed' && (
              <Button
                variant="outline"
                onClick={() => navigate('/history')}
                className="w-full"
              >
                View History
              </Button>
            )}
          </div>

          {/* Status Messages */}
          {ride.status === 'requested' && (
            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
              <p className="text-yellow-800">Waiting for driver to accept your ride request...</p>
            </div>
          )}
          
          {ride.status === 'accepted' && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded">
              <p className="text-green-800">Driver has accepted your ride! They're on their way.</p>
            </div>
          )}
          
          {ride.status === 'en_route' && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded">
              <p className="text-blue-800">Driver is en route to your pickup location.</p>
            </div>
          )}
          
          {ride.status === 'arrived' && (
            <div className="mt-4 p-4 bg-orange-50 border-2 border-orange-300 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-2xl">🚗</span>
                <p className="text-orange-900 font-bold text-lg">Driver Has Arrived!</p>
              </div>
              <p className="text-orange-800">Your driver {ride.driver_name} has arrived at your pickup location. Please proceed to the vehicle.</p>
            </div>
          )}
          
          {ride.status === 'completed' && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded">
              <p className="text-green-800 font-semibold mb-2">Ride Completed!</p>
              <p className="text-green-700 text-sm mb-4">Please complete payment to finish your ride.</p>
              <Button
                onClick={() => navigate(`/ride/${ride.id}/payment`)}
                className="w-full"
              >
                Proceed to Payment
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

