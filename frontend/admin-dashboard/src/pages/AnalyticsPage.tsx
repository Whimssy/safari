import { useQuery } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import { mockApi } from '../services/mockApi'
import { formatCurrency } from '@cities-ride/shared'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function AnalyticsPage() {
  const { data: operationalMetrics } = useQuery({
    queryKey: ['operationalMetrics'],
    queryFn: () => mockApi.getOperationalMetrics(),
  })

  const { data: financialMetrics } = useQuery({
    queryKey: ['financialMetrics'],
    queryFn: () => mockApi.getFinancialMetrics(),
  })

  // Mock chart data
  const revenueData = [
    { month: 'Jan', revenue: 2000000 },
    { month: 'Feb', revenue: 2200000 },
    { month: 'Mar', revenue: 2500000 },
    { month: 'Apr', revenue: 2400000 },
    { month: 'May', revenue: 2600000 },
    { month: 'Jun', revenue: 2500000 },
  ]

  const ridesData = [
    { day: 'Mon', rides: 120 },
    { day: 'Tue', rides: 145 },
    { day: 'Wed', rides: 130 },
    { day: 'Thu', rides: 160 },
    { day: 'Fri', rides: 180 },
    { day: 'Sat', rides: 200 },
    { day: 'Sun', rides: 175 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Analytics</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">Monthly Revenue</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Line type="monotone" dataKey="revenue" stroke="#0284c7" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">Weekly Rides</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ridesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="rides" fill="#0284c7" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {operationalMetrics && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold mb-4">Operational Metrics</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Match Rate</span>
                  <span className="font-semibold">{(operationalMetrics.match_rate * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cancel Rate</span>
                  <span className="font-semibold">{(operationalMetrics.cancel_rate * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ETA Accuracy</span>
                  <span className="font-semibold">{(operationalMetrics.avg_eta_accuracy * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">On-Time Arrivals</span>
                  <span className="font-semibold">{(operationalMetrics.on_time_arrivals * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          )}

          {financialMetrics && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold mb-4">Financial Metrics</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Revenue</span>
                  <span className="font-semibold">{formatCurrency(financialMetrics.total_revenue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Commission %</span>
                  <span className="font-semibold">{financialMetrics.commission_percentage}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ARPU</span>
                  <span className="font-semibold">{formatCurrency(financialMetrics.arpu)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Driver Earnings</span>
                  <span className="font-semibold">{formatCurrency(financialMetrics.driver_earnings_distribution.avg)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

