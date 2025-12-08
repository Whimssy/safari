import type {
  User,
  AuthResponse,
  DriverProfile,
  RideOffer,
  Ride,
  Earning,
  EarningsSummary,
  Location,
} from '@cities-ride/shared'
import { sharedStorage } from '@cities-ride/shared'

// Mock data
let mockDrivers: User[] = [
  {
    id: 'driver-1',
    name: 'James Kariuki',
    phone: '+254723456789',
    email: 'james@example.com',
    role: 'driver',
    status: 'active',
    kyc_level: 2,
    created_at: new Date().toISOString(),
  },
]

let mockDriverProfiles: DriverProfile[] = [
  {
    user_id: 'driver-1',
    license_no: 'DL-12345',
    vehicle_id: 'vehicle-1',
    onboarding_status: 'verified',
    rating_avg: 4.8,
    rating_count: 127,
    earnings_total: 125000,
    availability_status: 'offline',
    city_id: 'nairobi',
  },
]

let mockEarnings: Earning[] = []

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockApi = {
  // Authentication
  async registerDriver(
    name: string,
    phone: string,
    email: string | undefined,
    licenseNo: string
  ): Promise<User> {
    await delay(1000)
    
    // Check if driver already exists
    const existingDriver = mockDrivers.find((d) => d.phone === phone)
    if (existingDriver) {
      throw new Error('Driver with this phone number already exists')
    }
    
    const newDriver: User = {
      id: `driver-${Date.now()}`,
      name,
      phone,
      email,
      role: 'driver',
      status: 'active',
      kyc_level: 1,
      created_at: new Date().toISOString(),
    }
    
    mockDrivers.push(newDriver)
    
    // Create driver profile
    const newProfile: DriverProfile = {
      user_id: newDriver.id,
      license_no: licenseNo,
      vehicle_id: `vehicle-${Date.now()}`,
      onboarding_status: 'pending',
      rating_avg: 0,
      rating_count: 0,
      earnings_total: 0,
      availability_status: 'offline',
      city_id: 'nairobi',
    }
    
    mockDriverProfiles.push(newProfile)
    return newDriver
  },

  async login(phone: string, otp: string): Promise<AuthResponse> {
    await delay(1000)
    
    if (otp === '1234') {
      let driver = mockDrivers.find((d) => d.phone === phone)
      
      // If driver doesn't exist, create one (for demo purposes)
      if (!driver) {
        driver = {
          id: `driver-${Date.now()}`,
          name: 'New Driver',
          phone,
          role: 'driver',
          status: 'active',
          kyc_level: 1,
          created_at: new Date().toISOString(),
        }
        mockDrivers.push(driver)
      }
      
      return {
        user: driver,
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
    return mockDrivers[0] || mockDrivers[mockDrivers.length - 1]
  },

  // Driver Profile
  async getDriverProfile(): Promise<DriverProfile> {
    await delay(300)
    const currentUser = await this.getCurrentUser()
    const profile = mockDriverProfiles.find((p) => p.user_id === currentUser.id)
    return profile || mockDriverProfiles[0]
  },

  async updateAvailability(status: 'online' | 'offline'): Promise<DriverProfile> {
    await delay(500)
    const profile = await this.getDriverProfile()
    profile.availability_status = status
    return profile
  },

  // Ride Offers
  async getOffers(): Promise<RideOffer[]> {
    await delay(500)
    
    const profile = await this.getDriverProfile()
    
    // Only show offers if driver is online
    if (profile.availability_status !== 'online') {
      return []
    }
    
    // Get offers from shared storage
    const offers = sharedStorage.getOffers()
    return offers
  },

  async acceptOffer(rideId: string): Promise<Ride> {
    await delay(800)
    
    const offer = sharedStorage.getOffers().find((o) => o.ride_id === rideId)
    if (!offer) throw new Error('Offer not found')
    
    const currentUser = await this.getCurrentUser()
    
    // Mock driver location (where driver is coming from)
    const driverLocation: Location = {
      lat: -1.2800 + (Math.random() - 0.5) * 0.1, // Random location near Nairobi
      lng: 36.8200 + (Math.random() - 0.5) * 0.1,
      address: 'Nairobi CBD', // Default location
    }
    
    // Get the ride from shared storage
    let ride = sharedStorage.getRide(rideId)
    if (!ride) {
      // Create ride if it doesn't exist
      ride = {
        id: rideId,
        passenger_id: 'passenger-1',
        driver_id: currentUser.id,
        driver_name: currentUser.name,
        driver_location: driverLocation,
        origin: offer.origin,
        destination: offer.destination,
        distance_km: offer.distance_km,
        eta_minutes: Math.round(offer.distance_km * 2),
        price_total: offer.estimated_fare,
        price_breakdown: {
          driver_base_fare: offer.driver_base_fare,
          pickup_fee: 100,
          waiting_fee: 0,
          service_fee: Math.round((offer.driver_base_fare + 100) * 0.15),
          multiplier_amount: 0,
          extra_services: 0,
          total: offer.estimated_fare,
        },
        status: 'accepted',
        created_at: offer.created_at,
        accepted_at: new Date().toISOString(),
        city_id: 'nairobi',
      }
      sharedStorage.addRide(ride)
    } else {
      // Update existing ride with driver info
      sharedStorage.updateRide(rideId, {
        status: 'accepted',
        driver_id: currentUser.id,
        driver_name: currentUser.name,
        driver_location: driverLocation,
        accepted_at: new Date().toISOString(),
      })
      ride = sharedStorage.getRide(rideId)!
    }
    
    // Remove from offers
    sharedStorage.removeOffer(rideId)
    
    // Update driver availability
    const profile = await this.getDriverProfile()
    profile.availability_status = 'on_ride'
    
    return ride
  },

  async rejectOffer(rideId: string): Promise<void> {
    await delay(300)
    sharedStorage.removeOffer(rideId)
  },

  // Rides
  async getRide(rideId: string): Promise<Ride> {
    await delay(300)
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    return ride
  },

  async getActiveRide(): Promise<Ride | null> {
    await delay(300)
    const currentUser = await this.getCurrentUser()
    const rides = sharedStorage.getRides()
    return rides.find((r) => 
      r.driver_id === currentUser.id && 
      r.status !== 'completed' && 
      r.status !== 'canceled'
    ) || null
  },

  async markArrived(rideId: string): Promise<Ride> {
    await delay(500)
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    sharedStorage.updateRide(rideId, {
      status: 'arrived',
      arrived_at: new Date().toISOString(),
    })
    return sharedStorage.getRide(rideId)!
  },

  async startRide(rideId: string): Promise<Ride> {
    await delay(500)
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    sharedStorage.updateRide(rideId, {
      status: 'en_route',
      started_at: new Date().toISOString(),
    })
    return sharedStorage.getRide(rideId)!
  },

  async completeRide(rideId: string): Promise<Ride> {
    await delay(500)
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    sharedStorage.updateRide(rideId, {
      status: 'completed',
      completed_at: new Date().toISOString(),
    })
    
    // Create earning
    const earning: Earning = {
      id: `earning-${Date.now()}`,
      driver_id: mockDriver.id,
      ride_id: rideId,
      gross_amount: ride.price_total,
      commission_amount: ride.price_breakdown.service_fee,
      bonuses_amount: 0,
      net_amount: ride.price_total - ride.price_breakdown.service_fee,
      settled_at: new Date().toISOString(),
    }
    
    mockEarnings.push(earning)
    const profile = await this.getDriverProfile()
    profile.earnings_total += earning.net_amount
    profile.availability_status = 'online'
    
    return ride
  },

  // Earnings
  async getEarningsSummary(): Promise<EarningsSummary> {
    await delay(300)
    
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const todayEarnings = mockEarnings
      .filter((e) => new Date(e.settled_at!) >= today)
      .reduce((sum, e) => sum + e.net_amount, 0)
    
    const weekAgo = new Date(today)
    weekAgo.setDate(weekAgo.getDate() - 7)
    
    const weekEarnings = mockEarnings
      .filter((e) => new Date(e.settled_at!) >= weekAgo)
      .reduce((sum, e) => sum + e.net_amount, 0)
    
    const monthAgo = new Date(today)
    monthAgo.setMonth(monthAgo.getMonth() - 1)
    
    const monthEarnings = mockEarnings
      .filter((e) => new Date(e.settled_at!) >= monthAgo)
      .reduce((sum, e) => sum + e.net_amount, 0)
    
    const profile = await this.getDriverProfile()
    
    return {
      today: todayEarnings,
      week: weekEarnings,
      month: monthEarnings,
      total: profile.earnings_total,
    }
  },

  async getEarnings(): Promise<Earning[]> {
    await delay(300)
    return [...mockEarnings].reverse()
  },
}

