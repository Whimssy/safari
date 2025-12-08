import type {
  User,
  AuthResponse,
  Ride,
  Location,
  PriceBreakdown,
  Payment,
  Rating,
} from '@cities-ride/shared'
import { sharedStorage } from '@cities-ride/shared'

// Mock data storage (simulates backend)
let mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    phone: '+254712345678',
    email: 'john@example.com',
    role: 'passenger',
    status: 'active',
    kyc_level: 1,
    created_at: new Date().toISOString(),
  },
]

let mockPayments: Payment[] = []
let mockRatings: Rating[] = []

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockApi = {
  // Authentication
  async registerPassenger(name: string, phone: string, email?: string): Promise<User> {
    await delay(1000)
    
    // Check if user already exists
    const existingUser = mockUsers.find((u) => u.phone === phone)
    if (existingUser) {
      throw new Error('User with this phone number already exists')
    }
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      phone,
      email,
      role: 'passenger',
      status: 'active',
      kyc_level: 1,
      created_at: new Date().toISOString(),
    }
    
    mockUsers.push(newUser)
    return newUser
  },

  async login(phone: string, otp: string): Promise<AuthResponse> {
    await delay(1000)
    
    if (otp === '1234') {
      let user = mockUsers.find((u) => u.phone === phone)
      
      // If user doesn't exist, create one (for demo purposes)
      if (!user) {
        user = {
          id: `user-${Date.now()}`,
          name: 'New User',
          phone,
          role: 'passenger',
          status: 'active',
          kyc_level: 1,
          created_at: new Date().toISOString(),
        }
        mockUsers.push(user)
      }
      
      return {
        user,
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
    // In real app, get from token
    return mockUsers[0] || mockUsers[mockUsers.length - 1]
  },

  // Pricing
  async calculateQuote(
    origin: Location,
    destination: Location,
    driverBaseFare: number = 500
  ): Promise<{
    quote: number
    breakdown: PriceBreakdown
    distance_km: number
    eta_minutes: number
  }> {
    await delay(500)
    
    // Mock distance calculation (simplified)
    const distance_km = Math.random() * 50 + 5 // 5-55 km
    const eta_minutes = Math.round(distance_km * 2) // ~2 min per km
    
    // Mock pricing calculation
    const pickup_fee = 100
    const waiting_fee = 0 // No waiting initially
    const service_fee_percent = 0.15
    const service_fee = (driverBaseFare + pickup_fee) * service_fee_percent
    const multiplier_amount = 0 // No surge initially
    
    const subtotal = driverBaseFare + pickup_fee + waiting_fee + multiplier_amount
    const total = subtotal + service_fee
    
    return {
      quote: Math.round(total),
      breakdown: {
        driver_base_fare: driverBaseFare,
        pickup_fee,
        waiting_fee,
        service_fee: Math.round(service_fee),
        multiplier_amount,
        extra_services: 0,
        total: Math.round(total),
      },
      distance_km: Math.round(distance_km * 10) / 10,
      eta_minutes,
    }
  },

  // Rides
  async createRide(
    origin: Location,
    destination: Location,
    driverBaseFare: number
  ): Promise<Ride> {
    await delay(800)
    
    const quote = await this.calculateQuote(origin, destination, driverBaseFare)
    const currentUser = await this.getCurrentUser()
    
    const ride: Ride = {
      id: `ride-${Date.now()}`,
      passenger_id: currentUser.id,
      origin,
      destination,
      distance_km: quote.distance_km,
      eta_minutes: quote.eta_minutes,
      price_total: quote.quote,
      price_breakdown: quote.breakdown,
      status: 'requested',
      created_at: new Date().toISOString(),
      city_id: 'nairobi',
    }
    
    // Save to shared storage
    sharedStorage.addRide(ride)
    
    // Create offer for drivers
    const offer = {
      ride_id: ride.id,
      passenger_name: currentUser.name || 'Passenger',
      passenger_rating: 4.5,
      origin: ride.origin,
      destination: ride.destination,
      distance_km: ride.distance_km,
      estimated_fare: ride.price_total,
      driver_base_fare: driverBaseFare,
      created_at: ride.created_at,
    }
    sharedStorage.addOffer(offer)
    
    // Simulate automatic driver acceptance after 5 seconds (for demo)
    setTimeout(async () => {
      const storedRide = sharedStorage.getRide(ride.id)
      if (storedRide && storedRide.status === 'requested') {
        // Mock driver info for auto-acceptance
        const mockDriverLocation: Location = {
          lat: -1.2800 + (Math.random() - 0.5) * 0.1,
          lng: 36.8200 + (Math.random() - 0.5) * 0.1,
          address: 'Nairobi CBD',
        }
        
        sharedStorage.updateRide(ride.id, {
          status: 'accepted',
          driver_id: 'driver-1',
          driver_name: 'James Kariuki', // Mock driver name
          driver_location: mockDriverLocation,
          accepted_at: new Date().toISOString(),
        })
        sharedStorage.removeOffer(ride.id)
      }
    }, 5000)
    
    return ride
  },

  async getRide(rideId: string): Promise<Ride> {
    await delay(300)
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    return ride
  },

  async getRides(): Promise<Ride[]> {
    await delay(300)
    const rides = sharedStorage.getRides()
    return [...rides].reverse() // Most recent first
  },

  async cancelRide(rideId: string): Promise<Ride> {
    await delay(500)
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    sharedStorage.updateRide(rideId, {
      status: 'canceled',
      canceled_at: new Date().toISOString(),
    })
    sharedStorage.removeOffer(rideId)
    return { ...ride, status: 'canceled', canceled_at: new Date().toISOString() }
  },

  // Simulate ride status updates
  async updateRideStatus(rideId: string, status: Ride['status']): Promise<Ride> {
    await delay(300)
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    
    const updates: any = { status }
    
    if (status === 'accepted') {
      updates.driver_id = 'driver-1'
      updates.accepted_at = new Date().toISOString()
    } else if (status === 'en_route') {
      updates.started_at = new Date().toISOString()
    } else if (status === 'completed') {
      updates.completed_at = new Date().toISOString()
    }
    
    sharedStorage.updateRide(rideId, updates)
    return { ...ride, ...updates }
  },

  // Payments
  async initiatePayment(rideId: string, method: 'mpesa' | 'card'): Promise<Payment> {
    await delay(1000)
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    
    const payment: Payment = {
      id: `payment-${Date.now()}`,
      ride_id: rideId,
      passenger_id: ride.passenger_id,
      driver_id: ride.driver_id || 'driver-1',
      amount: ride.price_total,
      currency: 'KES',
      method,
      status: 'processing',
      initiated_at: new Date().toISOString(),
    }
    
    mockPayments.push(payment)
    
    // Simulate payment completion after 2 seconds
    setTimeout(() => {
      payment.status = 'completed'
      payment.settled_at = new Date().toISOString()
    }, 2000)
    
    return payment
  },

  async getPayment(paymentId: string): Promise<Payment> {
    await delay(300)
    const payment = mockPayments.find((p) => p.id === paymentId)
    if (!payment) throw new Error('Payment not found')
    return payment
  },

  // Ratings
  async submitRating(
    rideId: string,
    stars: number,
    comment?: string
  ): Promise<Rating> {
    await delay(500)
    
    const ride = sharedStorage.getRide(rideId)
    if (!ride) throw new Error('Ride not found')
    
    const rating: Rating = {
      id: `rating-${Date.now()}`,
      ride_id: rideId,
      rater_user_id: mockUsers[0].id,
      ratee_user_id: ride.driver_id || 'driver-1',
      stars,
      comment,
      created_at: new Date().toISOString(),
    }
    
    mockRatings.push(rating)
    return rating
  },
}

