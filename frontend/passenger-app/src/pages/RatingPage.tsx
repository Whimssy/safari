import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import { mockApi } from '../services/mockApi'
import { formatCurrency, formatDateTime } from '@cities-ride/shared'

export default function RatingPage() {
  const { rideId } = useParams<{ rideId: string }>()
  const navigate = useNavigate()
  const [stars, setStars] = useState(0)
  const [comment, setComment] = useState('')

  const { data: ride } = useQuery({
    queryKey: ['ride', rideId],
    queryFn: () => mockApi.getRide(rideId!),
    enabled: !!rideId,
  })

  const ratingMutation = useMutation({
    mutationFn: () => mockApi.submitRating(rideId!, stars, comment || undefined),
    onSuccess: () => {
      navigate('/history')
    },
  })

  if (!ride) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold mb-6">Rate Your Ride</h1>
          
          <div className="mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-semibold">Payment Completed!</p>
              <p className="text-green-700 text-sm mt-1">Thank you for using Cities Ride.</p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Ride Details</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <div>From: {ride.origin.address}</div>
                <div>To: {ride.destination.address}</div>
                {ride.driver_name && <div>Driver: {ride.driver_name}</div>}
                <div>Date: {formatDateTime(ride.completed_at || ride.created_at)}</div>
                <div>Amount: {formatCurrency(ride.price_total)}</div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">How was your ride?</h3>
              
              {/* Star Rating */}
              <div className="flex justify-center space-x-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setStars(star)}
                    className="text-4xl focus:outline-none transition-transform hover:scale-110"
                    type="button"
                  >
                    {star <= stars ? '⭐' : '☆'}
                  </button>
                ))}
              </div>
              {stars > 0 && (
                <p className="text-center text-sm text-gray-600">
                  {stars === 5 && 'Excellent!'}
                  {stars === 4 && 'Great!'}
                  {stars === 3 && 'Good'}
                  {stars === 2 && 'Fair'}
                  {stars === 1 && 'Poor'}
                </p>
              )}

              {/* Comment */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Leave a comment (optional)
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows={4}
                />
              </div>
            </div>
          </div>

          <div className="flex space-x-4">
            <Button
              onClick={() => ratingMutation.mutate()}
              isLoading={ratingMutation.isPending}
              disabled={stars === 0}
              className="flex-1"
              size="lg"
            >
              Submit Rating
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/history')}
            >
              Skip
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

