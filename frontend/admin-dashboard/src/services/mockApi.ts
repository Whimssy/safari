import type {
  User,
  AuthResponse,
  DriverProfile,
  Ride,
  PricingRule,
  Dispute,
  OperationalMetrics,
  FinancialMetrics,
} from '@cities-ride/shared'

// Mock data
let mockAdmin: User = {
  id: 'admin-1',
  name: 'Admin User',
  phone: '+254700000000',
  email: 'admin@citiesride.com',
  role: 'admin',
  status: 'active',
  kyc_level: 3,
  created_at: new Date().toISOString(),
}

let mockDrivers: (User & { profile: DriverProfile })[] = [
  {
    id: 'driver-1',
    name: 'James Kariuki',
    phone: '+254723456789',
    email: 'james@example.com',
    role: 'driver',
    status: 'active',
    kyc_level: 2,
    created_at: new Date().toISOString(),
    profile: {
      user_id: 'driver-1',
      license_no: 'DL-12345',
      vehicle_id: 'vehicle-1',
      onboarding_status: 'verified',
      rating_avg: 4.8,
      rating_count: 127,
      earnings_total: 125000,
      availability_status: 'online',
      city_id: 'nairobi',
    },
  },
  {
    id: 'driver-2',
    name: 'Peter Mwangi',
    phone: '+254734567890',
    email: 'peter@example.com',
    role: 'driver',
    status: 'active',
    kyc_level: 2,
    created_at: new Date().toISOString(),
    profile: {
      user_id: 'driver-2',
      license_no: 'DL-67890',
      vehicle_id: 'vehicle-2',
      onboarding_status: 'verified',
      rating_avg: 4.6,
      rating_count: 89,
      earnings_total: 98000,
      availability_status: 'offline',
      city_id: 'nairobi',
    },
  },
]

let mockRides: Ride[] = []
let mockPricingRules: PricingRule[] = [
  {
    id: 'rule-1',
    city_id: 'nairobi',
    base_fare_rule: 'flexible',
    per_km: 50,
    per_minute: 2,
    minimum_fare: 200,
    multipliers: {
      night: 1.2,
      weekend: 1.15,
      surge: 1.5,
    },
    currency: 'KES',
  },
]

let mockDisputes: Dispute[] = []

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockApi = {
  // Authentication
  async login(phone: string, otp: string): Promise<AuthResponse> {
    await delay(1000)
    
    if (otp === '1234') {
      return {
        user: mockAdmin,
        token: 'mock-jwt-token',
        refresh_token: 'mock-refresh-token',
      }
    }
    
    throw new Error('Invalid OTP')
  },

  async sendOTP(phone: string): Promise<{ success: boolean }> {
    await delay(500)
    return { success: true }
  },

  async getCurrentUser(): Promise<User> {
    await delay(300)
    return mockAdmin
  },

  // Drivers
  async getDrivers(): Promise<(User & { profile: DriverProfile })[]> {
    await delay(500)
    return mockDrivers
  },

  async verifyDriver(driverId: string): Promise<void> {
    await delay(500)
    const driver = mockDrivers.find((d) => d.id === driverId)
    if (driver) {
      driver.profile.onboarding_status = 'verified'
    }
  },

  async suspendDriver(driverId: string): Promise<void> {
    await delay(500)
    const driver = mockDrivers.find((d) => d.id === driverId)
    if (driver) {
      driver.status = 'suspended'
    }
  },

  // Rides
  async getRides(): Promise<Ride[]> {
    await delay(500)
    return mockRides
  },

  async getRide(rideId: string): Promise<Ride> {
    await delay(300)
    const ride = mockRides.find((r) => r.id === rideId)
    if (!ride) throw new Error('Ride not found')
    return ride
  },

  // Pricing Rules
  async getPricingRules(): Promise<PricingRule[]> {
    await delay(300)
    return mockPricingRules
  },

  async updatePricingRule(ruleId: string, updates: Partial<PricingRule>): Promise<PricingRule> {
    await delay(500)
    const rule = mockPricingRules.find((r) => r.id === ruleId)
    if (!rule) throw new Error('Rule not found')
    Object.assign(rule, updates)
    return rule
  },

  // Disputes
  async getDisputes(): Promise<Dispute[]> {
    await delay(500)
    return mockDisputes
  },

  async resolveDispute(disputeId: string, resolution: string): Promise<Dispute> {
    await delay(500)
    const dispute = mockDisputes.find((d) => d.id === disputeId)
    if (!dispute) throw new Error('Dispute not found')
    dispute.status = 'resolved'
    dispute.resolution_note = resolution
    dispute.resolved_at = new Date().toISOString()
    return dispute
  },

  // Analytics
  async getOperationalMetrics(): Promise<OperationalMetrics> {
    await delay(500)
    return {
      match_rate: 0.85,
      cancel_rate: 0.12,
      avg_eta_accuracy: 0.92,
      on_time_arrivals: 0.88,
    }
  },

  async getFinancialMetrics(): Promise<FinancialMetrics> {
    await delay(500)
    return {
      total_revenue: 2500000,
      commission_percentage: 15,
      arpu: 850,
      driver_earnings_distribution: {
        min: 50000,
        max: 200000,
        avg: 125000,
      },
    }
  },
}

