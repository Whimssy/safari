import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Cities Ride</h3>
            <p className="text-sm">
              Fair, transparent, driver-empowered long-distance taxi platform for Kenya.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">For Passengers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/signup" className="hover:text-white">Sign Up</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li><Link to="/book" className="hover:text-white">Book a Ride</Link></li>
              <li><Link to="/help" className="hover:text-white">Help Center</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">For Drivers</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/driver-app" className="hover:text-white">Become a Driver</a></li>
              <li><a href="/driver-app/login" className="hover:text-white">Driver Login</a></li>
              <li><a href="/driver-app/signup" className="hover:text-white">Driver Sign Up</a></li>
              <li><a href="/driver-earnings" className="hover:text-white">Earnings</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/safety" className="hover:text-white">Safety</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">
              © {new Date().getFullYear()} Cities Ride. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm hover:text-white">Facebook</a>
              <a href="#" className="text-sm hover:text-white">Twitter</a>
              <a href="#" className="text-sm hover:text-white">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

