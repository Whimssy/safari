import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Cities Ride - Driver</h3>
            <p className="text-sm">
              Earn fair income with transparent pricing. Set your base fare and grow your business.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">For Drivers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/signup" className="hover:text-white">Sign Up</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li><Link to="/offers" className="hover:text-white">View Offers</Link></li>
              <li><Link to="/earnings" className="hover:text-white">Earnings</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/help" className="hover:text-white">Help Center</a></li>
              <li><a href="/safety" className="hover:text-white">Safety Guidelines</a></li>
              <li><a href="/requirements" className="hover:text-white">Requirements</a></li>
              <li><a href="/faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/contact" className="hover:text-white">Contact Us</a></li>
              <li><a href="/terms" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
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

