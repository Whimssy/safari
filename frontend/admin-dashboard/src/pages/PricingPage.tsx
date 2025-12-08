import { useQuery } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import { mockApi } from '../services/mockApi'
import { formatCurrency } from '@cities-ride/shared'

export default function PricingPage() {
  const { data: rules, isLoading } = useQuery({
    queryKey: ['pricingRules'],
    queryFn: () => mockApi.getPricingRules(),
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-lg">Loading pricing rules...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Pricing Rules</h1>
        
        {!rules || rules.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600">No pricing rules configured.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {rules.map((rule) => (
              <div key={rule.id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">City: {rule.city_id}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Per KM</div>
                    <div className="font-semibold">{formatCurrency(rule.per_km)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Per Minute</div>
                    <div className="font-semibold">{formatCurrency(rule.per_minute)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Minimum Fare</div>
                    <div className="font-semibold">{formatCurrency(rule.minimum_fare)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Currency</div>
                    <div className="font-semibold">{rule.currency}</div>
                  </div>
                </div>
                {rule.multipliers && (
                  <div className="mt-4 pt-4 border-t">
                    <div className="text-sm font-medium mb-2">Multipliers</div>
                    <div className="grid grid-cols-3 gap-4">
                      {rule.multipliers.night && (
                        <div>
                          <div className="text-sm text-gray-600">Night</div>
                          <div className="font-semibold">{rule.multipliers.night}x</div>
                        </div>
                      )}
                      {rule.multipliers.weekend && (
                        <div>
                          <div className="text-sm text-gray-600">Weekend</div>
                          <div className="font-semibold">{rule.multipliers.weekend}x</div>
                        </div>
                      )}
                      {rule.multipliers.surge && (
                        <div>
                          <div className="text-sm text-gray-600">Surge</div>
                          <div className="font-semibold">{rule.multipliers.surge}x</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

