// User and Authentication Types
export type UserRole = 'passenger' | 'driver' | 'admin';

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: UserRole;
  status: 'active' | 'inactive' | 'suspended';
  kyc_level: number;
  created_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refresh_token: string;
}

// Driver Types
export interface DriverProfile {
  user_id: string;
  license_no: string;
  vehicle_id: string;
  onboarding_status: 'pending' | 'verified' | 'rejected';
  rating_avg: number;
  rating_count: number;
  earnings_total: number;
  availability_status: 'online' | 'offline' | 'on_ride';
  city_id: string;
}

export interface Vehicle {
  id: string;
  driver_id: string;
  make: string;
  model: string;
  year: number;
  color: string;
  plate_number: string;
  capacity: number;
}

// Passenger Types
export interface PassengerProfile {
  user_id: string;
  preferred_payment_method: 'mpesa' | 'card';
  rating_avg: number;
  rating_count: number;
}

// Ride Types
export type RideStatus = 
  | 'requested' 
  | 'pending_driver' 
  | 'accepted' 
  | 'en_route' 
  | 'arrived'
  | 'completed' 
  | 'canceled';

export interface Location {
  lat: number;
  lng: number;
  address?: string;
}

export interface Ride {
  id: string;
  passenger_id: string;
  driver_id?: string;
  driver_name?: string;
  driver_location?: Location;
  origin: Location;
  destination: Location;
  distance_km: number;
  eta_minutes: number;
  price_total: number;
  price_breakdown: PriceBreakdown;
  status: RideStatus;
  created_at: string;
  accepted_at?: string;
  started_at?: string;
  arrived_at?: string;
  completed_at?: string;
  canceled_at?: string;
  city_id: string;
}

export interface PriceBreakdown {
  driver_base_fare: number;
  pickup_fee: number;
  waiting_fee: number;
  service_fee: number;
  multiplier_amount: number;
  extra_services: number;
  total: number;
}

export interface RideOffer {
  ride_id: string;
  passenger_name: string;
  passenger_rating: number;
  origin: Location;
  destination: Location;
  distance_km: number;
  estimated_fare: number;
  driver_base_fare: number;
  created_at: string;
}

// Pricing Types
export interface PricingRule {
  id: string;
  city_id: string;
  base_fare_rule: string;
  per_km: number;
  per_minute: number;
  minimum_fare: number;
  multipliers: {
    night?: number;
    weekend?: number;
    surge?: number;
  };
  currency: string;
}

// Payment Types
export type PaymentMethod = 'mpesa' | 'card';
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  id: string;
  ride_id: string;
  passenger_id: string;
  driver_id: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  provider_ref?: string;
  initiated_at: string;
  settled_at?: string;
}

// Earnings Types
export interface Earning {
  id: string;
  driver_id: string;
  ride_id: string;
  gross_amount: number;
  commission_amount: number;
  bonuses_amount: number;
  net_amount: number;
  settled_at?: string;
}

export interface EarningsSummary {
  today: number;
  week: number;
  month: number;
  total: number;
}

// Rating Types
export interface Rating {
  id: string;
  ride_id: string;
  rater_user_id: string;
  ratee_user_id: string;
  stars: number;
  comment?: string;
  created_at: string;
}

// City Types
export interface City {
  id: string;
  name: string;
  timezone: string;
  currency: string;
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  active: boolean;
}

// Notification Types
export interface Notification {
  id: string;
  user_id: string;
  channel: 'push' | 'sms' | 'email';
  title: string;
  message: string;
  status: 'sent' | 'pending' | 'failed';
  sent_at?: string;
}

// Safety Types
export interface SafetyIncident {
  id: string;
  ride_id: string;
  reporter_user_id: string;
  type: 'emergency' | 'harassment' | 'accident' | 'other';
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolved_by?: string;
  resolved_at?: string;
}

// Dispute Types
export interface Dispute {
  id: string;
  ride_id: string;
  initiator_user_id: string;
  reason: string;
  status: 'open' | 'in_review' | 'resolved' | 'dismissed';
  resolution_note?: string;
  resolved_at?: string;
}

// Analytics Types
export interface OperationalMetrics {
  match_rate: number;
  cancel_rate: number;
  avg_eta_accuracy: number;
  on_time_arrivals: number;
}

export interface FinancialMetrics {
  total_revenue: number;
  commission_percentage: number;
  arpu: number;
  driver_earnings_distribution: {
    min: number;
    max: number;
    avg: number;
  };
}

