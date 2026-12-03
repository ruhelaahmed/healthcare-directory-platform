import { Outlet, Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export default function Layout() {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="text-2xl font-bold text-primary">HealthCare</Link>
            <div className="flex gap-6 items-center">
              <Link to="/doctors" className="text-gray-700 hover:text-primary">Doctors</Link>
              <Link to="/classifieds" className="text-gray-700 hover:text-primary">Classifieds</Link>
              {user ? (
                <>
                  <Link to="/dashboard" className="text-gray-700 hover:text-primary">Dashboard</Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="text-gray-700 hover:text-primary">Admin</Link>
                  )}
                  <button onClick={logout} className="text-gray-700 hover:text-primary">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-primary">Login</Link>
                  <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
      <footer className="bg-gray-800 text-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">About Us</h3>
              <p className="text-gray-300 text-sm">Connecting patients with top healthcare professionals across Pakistan.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/doctors" className="text-gray-300 hover:text-white">Find Doctors</Link></li>
                <li><Link to="/classifieds" className="text-gray-300 hover:text-white">Classifieds</Link></li>
                <li><Link to="/register" className="text-gray-300 hover:text-white">Register</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>📧 info@healthcare.com</li>
                <li>📞 +92-300-1234567</li>
                <li>📍 Karachi, Pakistan</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Demo Info</h3>
              <div className="bg-yellow-600 p-3 rounded text-sm">
                <p className="font-semibold mb-1">Demo Project</p>
                <p className="text-xs">Created for Asad Lodhi</p>
                <p className="text-xs">Freelancer.com Project</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
            <p>&copy; 2024 Healthcare Directory. All rights reserved. | Demo Version</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
