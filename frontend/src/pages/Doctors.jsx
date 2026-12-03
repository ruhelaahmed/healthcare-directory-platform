import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    specialization: searchParams.get('specialization') || '',
    city: searchParams.get('city') || '',
    search: ''
  });

  const mockDoctors = [
    { id: 1, name: 'Dr. Raman Kumar', spec: 'Paediatric Neurologist', city: 'Karachi', rating: 4.8, reviews: 1518, fee: 2500, exp: 18, available: ['Physical', 'Virtual'] },
    { id: 2, name: 'Dr. Arit Parkash', spec: 'Pediatric Gastroenterologist', city: 'Karachi', rating: 4.9, reviews: 856, fee: 3000, exp: 16, available: ['Physical', 'Virtual'] },
    { id: 3, name: 'Dr. Asif Paracha', spec: 'Pediatric Orthopedic Surgeon', city: 'Karachi', rating: 4.7, reviews: 542, fee: 2800, exp: 14, available: ['Physical'] },
    { id: 4, name: 'Dr. Muhammad Younus Jamal Siddiqi', spec: 'Hematologist', city: 'Karachi', rating: 4.6, reviews: 324, fee: 2200, exp: 12, available: ['Physical', 'Virtual'] },
    { id: 5, name: 'Mozamila Mughal', spec: 'Nutritionist', city: 'Karachi', rating: 4.8, reviews: 435, fee: 1800, exp: 26, available: ['Physical', 'Virtual'] },
    { id: 6, name: 'Dr. Iram Javed', spec: 'Paediatric Neurologist', city: 'Faisalabad', rating: 4.8, reviews: 310, fee: 2000, exp: 12, available: ['Physical', 'Virtual'] },
    { id: 7, name: 'Dr. Faisal Zafar', spec: 'Paediatric Neurologist', city: 'Multan', rating: 4.7, reviews: 215, fee: 1800, exp: 14, available: ['Physical', 'Virtual'] },
    { id: 8, name: 'Dr. Naveen Manzoor', spec: 'Internal Medicine', city: 'Karachi', rating: 4.5, reviews: 128, fee: 1500, exp: 7, available: ['Physical', 'Virtual'] },
    { id: 9, name: 'Dr. Shanil Kadir', spec: 'Gastroenterologist', city: 'Karachi', rating: 4.9, reviews: 243, fee: 3500, exp: 15, available: ['Physical'] },
    { id: 10, name: 'Dr. Farida Jan', spec: 'Paediatric Neurologist', city: 'Karachi', rating: 4.7, reviews: 182, fee: 2500, exp: 25, available: ['Physical', 'Virtual'] },
    { id: 11, name: 'Dr. Iftikhar Ahmed', spec: 'Physiotherapist', city: 'Karachi', rating: 4.6, reviews: 267, fee: 1200, exp: 10, available: ['Physical'] },
    { id: 12, name: 'Dr. Tufail Bawa', spec: 'Urologist', city: 'Karachi', rating: 4.8, reviews: 421, fee: 2800, exp: 18, available: ['Physical', 'Virtual'] }
  ];

  const filteredDoctors = mockDoctors.filter(doc => {
    const matchSpec = !filters.specialization || doc.spec.toLowerCase().includes(filters.specialization.toLowerCase());
    const matchCity = !filters.city || doc.city.toLowerCase().includes(filters.city.toLowerCase());
    const matchSearch = !filters.search || doc.name.toLowerCase().includes(filters.search.toLowerCase());
    return matchSpec && matchCity && matchSearch;
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    if (key !== 'search') {
      setSearchParams({ specialization: newFilters.specialization, city: newFilters.city });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Find Doctors</h1>
      <p className="text-gray-600 mb-8">Search and filter from {mockDoctors.length} verified healthcare professionals</p>
      
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search by name..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Specialization"
            value={filters.specialization}
            onChange={(e) => handleFilterChange('specialization', e.target.value)}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="City"
            value={filters.city}
            onChange={(e) => handleFilterChange('city', e.target.value)}
            className="px-4 py-2 border rounded-lg"
          />
        </div>
      </div>

      <p className="text-gray-600 mb-4">Showing {filteredDoctors.length} doctors</p>

      <div className="grid md:grid-cols-3 gap-6">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl">👨‍⚕️</span>
            </div>
            <h3 className="font-bold text-lg text-center mb-2">{doctor.name}</h3>
            <p className="text-blue-600 text-center mb-2">{doctor.spec}</p>
            <div className="flex justify-center items-center gap-2 mb-3">
              <span className="text-yellow-500">★</span>
              <span className="font-semibold">{doctor.rating}</span>
              <span className="text-gray-500">({doctor.reviews})</span>
            </div>
            <div className="text-sm text-gray-600 space-y-1 mb-4">
              <p>📍 {doctor.city}</p>
              <p>💰 Fee: Rs. {doctor.fee}</p>
              <p>📅 {doctor.exp} years experience</p>
              <p>🏥 {doctor.available.join(' / ')}</p>
            </div>
            <Link to={`/doctors/${doctor.id}`} 
              className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
