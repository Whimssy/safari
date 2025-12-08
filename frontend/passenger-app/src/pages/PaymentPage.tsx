import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import { mockApi } from '../services/mockApi'
import { formatCurrency } from '@cities-ride/shared'

export default function PaymentPage() {
  const { rideId } = useParams<{ rideId: string }>()
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card'>('mpesa')

  const { data: ride } = useQuery({
    queryKey: ['ride', rideId],
    queryFn: () => mockApi.getRide(rideId!),
    enabled: !!rideId,
  })

  const paymentMutation = useMutation({
    mutationFn: () => mockApi.initiatePayment(rideId!, paymentMethod),
    onSuccess: (payment) => {
      // Navigate to rating page after successful payment
      setTimeout(() => {
        navigate(`/ride/${rideId}/rating`)
      }, 2000)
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
          <h1 className="text-2xl font-bold mb-6">Complete Payment</h1>
          
          <div className="mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-semibold">Ride Completed Successfully!</p>
              <p className="text-green-700 text-sm mt-1">Please complete payment to finish your ride.</p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Payment Amount</h3>
              <div className="text-4xl font-bold text-primary-600 mb-2">
                {formatCurrency(ride.price_total)}
              </div>
              <div className="text-sm text-gray-600">
                From {ride.origin.address} to {ride.destination.address}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Select Payment Method</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setPaymentMethod('mpesa')}
                  className={`w-full p-4 border-2 rounded-lg text-left transition-colors ${
                    paymentMethod === 'mpesa'
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">M-Pesa</div>
                      <div className="text-sm text-gray-600">Pay via M-Pesa mobile money</div>
                    </div>
                    {paymentMethod === 'mpesa' && (
                      <div className="w-5 h-5 rounded-full bg-primary-600 border-4 border-primary-200"></div>
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full p-4 border-2 rounded-lg text-left transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">Card Payment</div>
                      <div className="text-sm text-gray-600">Pay with credit/debit card</div>
                    </div>
                    {paymentMethod === 'card' && (
                      <div className="w-5 h-5 rounded-full bg-primary-600 border-4 border-primary-200"></div>
                    )}
                  </div>
                </button>
              </div>
            </div>

            {paymentMethod === 'mpesa' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-yellow-800">
                  💡 You will receive an M-Pesa prompt on your phone. Enter your PIN to complete the payment.
                </p>
              </div>
            )}
          </div>

          <div className="flex space-x-4">
            <Button
              onClick={() => paymentMutation.mutate()}
              isLoading={paymentMutation.isPending}
              className="flex-1"
              size="lg"
            >
              Pay {formatCurrency(ride.price_total)}
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/history')}
            >
              Pay Later
            </Button>
          </div>

          {paymentMutation.isSuccess && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded">
              <p className="text-green-800">Payment processing... Redirecting to rating...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

