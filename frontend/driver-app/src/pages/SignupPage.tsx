import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'
import { formatPhoneNumber } from '@cities-ride/shared'
import { mockApi } from '../services/mockApi'

export default function SignupPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    licenseNo: '',
  })
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  
  const { login, sendOTP } = useAuth()
  const navigate = useNavigate()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSendOTP = async () => {
    if (!formData.name || !formData.phone || !formData.licenseNo) {
      setError('Please fill in all required fields')
      return
    }
    
    setIsLoading(true)
    setError('')
    
    try {
      await sendOTP(formData.phone)
      setStep(2)
    } catch (err) {
      setError('Failed to send OTP. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!otp) {
      setError('Please enter the OTP')
      return
    }
    
    setIsLoading(true)
    setError('')
    
    try {
      // Register driver first
      await mockApi.registerDriver(
        formData.name,
        formData.phone,
        formData.email,
        formData.licenseNo
      )
      
      // Then login
      await login(formData.phone, otp)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Become a Driver
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign up to start earning with Cities Ride
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSignup}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          {step === 1 ? (
            <div className="space-y-4">
              <Input
                label="Full Name"
                type="text"
                name="name"
                placeholder="James Kariuki"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                placeholder="+254723456789"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Driving License Number"
                type="text"
                name="licenseNo"
                placeholder="DL-12345"
                value={formData.licenseNo}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Email (Optional)"
                type="email"
                name="email"
                placeholder="james@example.com"
                value={formData.email}
                onChange={handleInputChange}
              />
              
              <Button
                type="button"
                onClick={handleSendOTP}
                isLoading={isLoading}
                className="w-full"
              >
                Continue
              </Button>
              
              <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-primary-600 hover:text-primary-700">
                  Login
                </Link>
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-sm text-gray-600 mb-4">
                OTP sent to {formatPhoneNumber(formData.phone)}. Use 1234 for demo.
              </div>
              
              <Input
                label="Enter OTP"
                type="text"
                placeholder="1234"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={4}
                required
              />
              
              <Button
                type="submit"
                isLoading={isLoading}
                className="w-full"
              >
                Complete Sign Up
              </Button>
              
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="w-full"
              >
                Back
              </Button>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

