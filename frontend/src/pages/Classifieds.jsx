import { useState } from 'react';

export default function Classifieds() {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  const mockClassifieds = [
    { id: 1, title: 'Wheelchair - Premium Quality', desc: 'Foldable wheelchair in excellent condition', price: 15000, location: 'Karachi', category: 'medical-equipment', contact: '0300-1234567' },
    { id: 2, title: 'Hospital Bed for Rent', desc: 'Electric hospital bed available for monthly rent', price: 8000, location: 'Lahore', category: 'medical-equipment', contact: '0321-9876543' },
    { id: 3, title: 'Oxygen Concentrator', desc: 'Portable oxygen concentrator, barely used', price: 45000, location: 'Islamabad', category: 'medical-equipment', contact: '0333-4567890' },
    { id: 4, title: 'Home Nursing Services', desc: 'Experienced nurses for home care services', price: 25000, location: 'Karachi', category: 'services', contact: '0300-2345678' },
    { id: 5, title: 'Physiotherapy at Home', desc: 'Certified physiotherapist available for home visits', price: 3000, location: 'Karachi', category: 'services', contact: '0321-8765432' },
    { id: 6, title: 'Medical Lab Technician Needed', desc: 'Experienced MLT required for diagnostic center', price: 40000, location: 'Faisalabad', category: 'jobs', contact: '0333-5678901' },
    { id: 7, title: 'Nebulizer Machine', desc: 'Omron nebulizer, used only twice', price: 6500, location: 'Multan', category: 'medical-equipment', contact: '0300-3456789' },
    { id: 8, title: 'Blood Pressure Monitor', desc: 'Digital BP monitor with memory function', price: 3500, location: 'Karachi', category: 'medical-equipment', contact: '0321-7654321' },
    { id: 9, title: 'Registered Nurse Position', desc: 'RN required for private hospital, night shift', price: 50000, location: 'Karachi', category: 'jobs', contact: '0333-6789012' },
    { id: 10, title: 'Ambulance Service', desc: '24/7 ambulance service with trained paramedics', price: 5000, location: 'Lahore', category: 'services', contact: '0300-4567890' },
    { id: 11, title: 'Glucometer with Strips', desc: 'Accu-Chek glucometer with 50 test strips', price: 2500, location: 'Karachi', category: 'medical-equipment', contact: '0321-6543210' },
    { id: 12, title: 'Medical Transcription Services', desc: 'Professional medical transcription and documentation', price: 15000, location: 'Islamabad', category: 'services', contact: '0333-7890123' }
  ];

  const filteredClassifieds = mockClassifieds.filter(item => {
    const matchCategory = !category || item.category === category;
    const matchSearch = !search || item.title.toLowerCase().includes(search.toLowerCase()) || 
                        item.desc.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Classifieds</h1>
      <p className="text-gray-600 mb-8">Browse medical equipment, services, and job listings</p>
      
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Search classifieds..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 border rounded-lg">
            <option value="">All Categories</option>
            <option value="medical-equipment">Medical Equipment</option>
            <option value="services">Healthcare Services</option>
            <option value="jobs">Jobs & Careers</option>
          </select>
        </div>
      </div>

      <p className="text-gray-600 mb-4">Showing {filteredClassifieds.length} listings</p>

      <div className="grid md:grid-cols-3 gap-6">
        {filteredClassifieds.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
            <div className="w-full h-40 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-5xl">
                {item.category === 'medical-equipment' ? '🏥' : 
                 item.category === 'services' ? '⚕️' : '💼'}
              </span>
            </div>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full mb-2">
              {item.category.replace('-', ' ').toUpperCase()}
            </span>
            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-3 text-sm">{item.desc}</p>
            <p className="text-blue-600 font-bold text-xl mb-2">Rs. {item.price.toLocaleString()}</p>
            <div className="text-sm text-gray-500 space-y-1 mb-4">
              <p>📍 {item.location}</p>
              <p>📞 {item.contact}</p>
            </div>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Contact Seller
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
