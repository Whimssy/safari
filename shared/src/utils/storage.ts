// Shared storage utilities for cross-app communication via localStorage
// This simulates a shared backend state for demo purposes

const STORAGE_KEYS = {
  RIDES: 'cities_ride_rides',
  OFFERS: 'cities_ride_offers',
  DRIVERS: 'cities_ride_drivers',
}

export const sharedStorage = {
  // Rides
  getRides(): any[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RIDES)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  },

  saveRides(rides: any[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.RIDES, JSON.stringify(rides))
    } catch (e) {
      console.error('Failed to save rides:', e)
    }
  },

  addRide(ride: any): void {
    const rides = this.getRides()
    rides.push(ride)
    this.saveRides(rides)
  },

  updateRide(rideId: string, updates: Partial<any>): void {
    const rides = this.getRides()
    const index = rides.findIndex((r) => r.id === rideId)
    if (index !== -1) {
      rides[index] = { ...rides[index], ...updates }
      this.saveRides(rides)
    }
  },

  getRide(rideId: string): any | null {
    const rides = this.getRides()
    return rides.find((r) => r.id === rideId) || null
  },

  // Offers (for drivers)
  getOffers(): any[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.OFFERS)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  },

  saveOffers(offers: any[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.OFFERS, JSON.stringify(offers))
    } catch (e) {
      console.error('Failed to save offers:', e)
    }
  },

  addOffer(offer: any): void {
    const offers = this.getOffers()
    // Check if offer already exists
    if (!offers.find((o) => o.ride_id === offer.ride_id)) {
      offers.push(offer)
      this.saveOffers(offers)
    }
  },

  removeOffer(rideId: string): void {
    const offers = this.getOffers()
    const filtered = offers.filter((o) => o.ride_id !== rideId)
    this.saveOffers(filtered)
  },
}

