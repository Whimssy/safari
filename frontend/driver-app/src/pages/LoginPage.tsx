import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'
import { formatPhoneNumber } from '@cities-ride/shared'

export default function LoginPage() {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  
  const { login, sendOTP } = useAuth()
  const navigate = useNavigate()

  const handleSendOTP = async () => {
    if (!phone) {
      setError('Please enter your phone number')
      return
    }
    
    setIsLoading(true)
    setError('')
    
    try {
      await sendOTP(phone)
      setOtpSent(true)
    } catch (err) {
      setError('Failed to send OTP. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!otp) {
      setError('Please enter the OTP')
      return
    }
    
    setIsLoading(true)
    setError('')
    
    try {
      await login(phone, otp)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Invalid OTP. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Cities Ride - Driver
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your driver account
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+254723456789"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={otpSent}
              required
            />
            
            {!otpSent ? (
              <Button
                type="button"
                onClick={handleSendOTP}
                isLoading={isLoading}
                className="w-full"
              >
                Send OTP
              </Button>
            ) : (
              <>
                <Input
                  label="Enter OTP"
                  type="text"
                  placeholder="1234"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={4}
                  required
                />
                <div className="text-sm text-gray-600">
                  OTP sent to {formatPhoneNumber(phone)}. Use 1234 for demo.
                </div>
                <Button
                  type="submit"
                  isLoading={isLoading}
                  className="w-full"
                >
                  Login
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setOtpSent(false)
                    setOtp('')
                  }}
                  className="w-full"
                >
                  Change Phone Number
                </Button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

