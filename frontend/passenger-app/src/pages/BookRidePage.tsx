import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import Input from '../components/Input'
import { mockApi } from '../services/mockApi'
import type { Location, PriceBreakdown } from '@cities-ride/shared'
import { formatCurrency, formatDistance, formatETA } from '@cities-ride/shared'

export default function BookRidePage() {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [driverBaseFare, setDriverBaseFare] = useState('500')
  const [quote, setQuote] = useState<{
    quote: number
    breakdown: PriceBreakdown
    distance_km: number
    eta_minutes: number
  } | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const navigate = useNavigate()

  // Mock locations (in real app, use map picker)
  const mockOrigin: Location = {
    lat: -1.2921,
    lng: 36.8219,
    address: origin || 'Nairobi, Kenya',
  }

  const mockDestination: Location = {
    lat: -1.3032,
    lng: 36.7123,
    address: destination || 'Destination, Kenya',
  }

  const handleCalculateQuote = async () => {
    if (!origin || !destination) {
      alert('Please enter origin and destination')
      return
    }

    setIsCalculating(true)
    try {
      const result = await mockApi.calculateQuote(
        mockOrigin,
        mockDestination,
        parseInt(driverBaseFare) || 500
      )
      setQuote(result)
    } catch (error) {
      alert('Failed to calculate quote')
    } finally {
      setIsCalculating(false)
    }
  }

  const createRideMutation = useMutation({
    mutationFn: () =>
      mockApi.createRide(mockOrigin, mockDestination, parseInt(driverBaseFare) || 500),
    onSuccess: (ride) => {
      navigate(`/ride/${ride.id}`)
    },
    onError: () => {
      alert('Failed to create ride')
    },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Book a Ride</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
          <div>
            <Input
              label="Pickup Location"
              placeholder="Enter pickup address"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
          </div>
          
          <div>
            <Input
              label="Destination"
              placeholder="Enter destination address"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
          
          <div>
            <Input
              label="Driver Base Fare (KES)"
              type="number"
              placeholder="500"
              value={driverBaseFare}
              onChange={(e) => setDriverBaseFare(e.target.value)}
            />
            <p className="mt-1 text-sm text-gray-500">
              This is the base fare set by the driver. Additional fees will be calculated.
            </p>
          </div>
          
          <Button
            onClick={handleCalculateQuote}
            isLoading={isCalculating}
            className="w-full"
          >
            Calculate Quote
          </Button>
          
          {quote && (
            <div className="mt-6 border-t pt-6">
              <h3 className="text-lg font-semibold mb-4">Price Breakdown</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Driver Base Fare</span>
                  <span className="font-medium">{formatCurrency(quote.breakdown.driver_base_fare)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pickup Fee</span>
                  <span className="font-medium">{formatCurrency(quote.breakdown.pickup_fee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Fee (15%)</span>
                  <span className="font-medium">{formatCurrency(quote.breakdown.service_fee)}</span>
                </div>
                {quote.breakdown.multiplier_amount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Surge Multiplier</span>
                    <span className="font-medium">{formatCurrency(quote.breakdown.multiplier_amount)}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatCurrency(quote.quote)}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-3 rounded">
                  <div className="text-sm text-gray-600">Distance</div>
                  <div className="font-semibold">{formatDistance(quote.distance_km)}</div>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <div className="text-sm text-gray-600">Estimated Time</div>
                  <div className="font-semibold">{formatETA(quote.eta_minutes)}</div>
                </div>
              </div>
              
              <Button
                onClick={() => createRideMutation.mutate()}
                isLoading={createRideMutation.isPending}
                className="w-full"
                size="lg"
              >
                Confirm & Book Ride
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

