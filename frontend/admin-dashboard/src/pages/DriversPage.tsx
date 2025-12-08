import { useQuery, useMutation } from '@tanstack/react-query'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import { mockApi } from '../services/mockApi'
import { formatPhoneNumber, formatRating } from '@cities-ride/shared'

export default function DriversPage() {
  const { data: drivers, refetch } = useQuery({
    queryKey: ['drivers'],
    queryFn: () => mockApi.getDrivers(),
  })

  const verifyMutation = useMutation({
    mutationFn: (driverId: string) => mockApi.verifyDriver(driverId),
    onSuccess: () => refetch(),
  })

  const suspendMutation = useMutation({
    mutationFn: (driverId: string) => mockApi.suspendDriver(driverId),
    onSuccess: () => refetch(),
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Drivers</h1>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">License</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {drivers?.map((driver) => (
                <tr key={driver.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{driver.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{formatPhoneNumber(driver.phone)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{driver.profile.license_no}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      driver.profile.onboarding_status === 'verified' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {driver.profile.onboarding_status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    ⭐ {formatRating(driver.profile.rating_avg)} ({driver.profile.rating_count})
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap space-x-2">
                    {driver.profile.onboarding_status !== 'verified' && (
                      <Button
                        size="sm"
                        onClick={() => verifyMutation.mutate(driver.id)}
                        isLoading={verifyMutation.isPending}
                      >
                        Verify
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => suspendMutation.mutate(driver.id)}
                      isLoading={suspendMutation.isPending}
                    >
                      Suspend
                      </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

