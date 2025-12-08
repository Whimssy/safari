import { useQuery } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import { mockApi } from '../services/mockApi'
import { formatCurrency } from '@cities-ride/shared'

export default function DashboardPage() {
  const { data: operationalMetrics } = useQuery({
    queryKey: ['operationalMetrics'],
    queryFn: () => mockApi.getOperationalMetrics(),
  })

  const { data: financialMetrics } = useQuery({
    queryKey: ['financialMetrics'],
    queryFn: () => mockApi.getFinancialMetrics(),
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
        
        {/* Operational Metrics */}
        {operationalMetrics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-1">Match Rate</div>
              <div className="text-3xl font-bold text-primary-600">
                {(operationalMetrics.match_rate * 100).toFixed(1)}%
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-1">Cancel Rate</div>
              <div className="text-3xl font-bold text-red-600">
                {(operationalMetrics.cancel_rate * 100).toFixed(1)}%
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-1">ETA Accuracy</div>
              <div className="text-3xl font-bold text-green-600">
                {(operationalMetrics.avg_eta_accuracy * 100).toFixed(1)}%
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-1">On-Time Arrivals</div>
              <div className="text-3xl font-bold text-blue-600">
                {(operationalMetrics.on_time_arrivals * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        )}

        {/* Financial Metrics */}
        {financialMetrics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
              <div className="text-2xl font-bold text-primary-600">
                {formatCurrency(financialMetrics.total_revenue)}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-1">Commission %</div>
              <div className="text-2xl font-bold">
                {financialMetrics.commission_percentage}%
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-1">ARPU</div>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(financialMetrics.arpu)}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-1">Avg Driver Earnings</div>
              <div className="text-2xl font-bold">
                {formatCurrency(financialMetrics.driver_earnings_distribution.avg)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

