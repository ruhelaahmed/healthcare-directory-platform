import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    { title: 'Find Top Healthcare Professionals', subtitle: 'Book appointments with verified doctors' },
    { title: 'Online Consultations Available', subtitle: 'Connect with doctors virtually from home' },
    { title: 'Medical Store & Lab Services', subtitle: 'Order medicines and book lab tests online' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const topDoctors = [
    { name: 'Dr. Raman Kumar', spec: 'Paediatric Neurologist', city: 'Karachi', rating: 4.8, reviews: 1518, exp: 18 },
    { name: 'Dr. Arit Parkash', spec: 'Pediatric Gastroenterologist', city: 'Karachi', rating: 4.9, reviews: 856, exp: 16 },
    { name: 'Dr. Farida Jan', spec: 'Paediatric Neurologist', city: 'Karachi', rating: 4.7, reviews: 182, exp: 25 },
    { name: 'Dr. Shanil Kadir', spec: 'Gastroenterologist', city: 'Karachi', rating: 4.9, reviews: 243, exp: 15 },
    { name: 'Dr. Iram Javed', spec: 'Paediatric Neurologist', city: 'Faisalabad', rating: 4.8, reviews: 310, exp: 12 },
    { name: 'Dr. Faisal Zafar', spec: 'Paediatric Neurologist', city: 'Multan', rating: 4.7, reviews: 215, exp: 14 }
  ];

  return (
    <div>
      {/* Demo Notice */}
      <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 text-center">
        <p className="font-semibold"> DEMO PROJECT - Created for Asad Lodhi (Freelancer.com)</p>
      </div>

      {/* Hero Slider */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in">{slides[currentSlide].title}</h1>
          <p className="text-xl mb-8">{slides[currentSlide].subtitle}</p>
          <div className="flex gap-4 justify-center">
            <Link to="/doctors" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Find Doctors
            </Link>
            <Link to="/classifieds" className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
              Browse Classifieds
            </Link>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {slides.map((_, idx) => (
              <button key={idx} onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full ${idx === currentSlide ? 'bg-white' : 'bg-white/50'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Doctors */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-2">Top Doctors</h2>
        <p className="text-gray-600 mb-8">Connect with our verified healthcare professionals</p>
        <div className="grid md:grid-cols-3 gap-6">
          {topDoctors.map((doctor, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
              <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">👨‍⚕️</span>
              </div>
              <h3 className="font-bold text-lg text-center mb-2">{doctor.name}</h3>
              <p className="text-blue-600 text-center mb-2">{doctor.spec}</p>
              <div className="flex justify-center items-center gap-2 mb-2">
                <span className="text-yellow-500">★</span>
                <span className="font-semibold">{doctor.rating}</span>
                <span className="text-gray-500">({doctor.reviews})</span>
              </div>
              <p className="text-sm text-gray-600 text-center mb-4">{doctor.city} • {doctor.exp} years exp</p>
              <Link to="/doctors" className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                View Profile
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Specializations */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Specializations</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: 'Pediatric Neurology', icon: '🧠' },
              { name: 'Gastroenterology', icon: '🏥' },
              { name: 'Cardiology', icon: '❤️' },
              { name: 'Orthopedics', icon: '🦴' },
              { name: 'Internal Medicine', icon: '💊' },
              { name: 'Urology', icon: '⚕️' },
              { name: 'Nutrition', icon: '🥗' },
              { name: 'Physiotherapy', icon: '🏃' }
            ].map(spec => (
              <Link key={spec.name} to={`/doctors?specialization=${spec.name}`} 
                className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition text-center">
                <div className="text-4xl mb-3">{spec.icon}</div>
                <h3 className="font-semibold text-lg">{spec.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl">📅</span>
            </div>
            <h3 className="font-bold text-xl mb-2">Book Appointments</h3>
            <p className="text-gray-600">Schedule consultations with top doctors</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl">💻</span>
            </div>
            <h3 className="font-bold text-xl mb-2">Online Consultation</h3>
            <p className="text-gray-600">Connect virtually from anywhere</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl">🔬</span>
            </div>
            <h3 className="font-bold text-xl mb-2">Lab Services</h3>
            <p className="text-gray-600">Book lab tests and get reports online</p>
          </div>
        </div>
      </section>
    </div>
  );
}
