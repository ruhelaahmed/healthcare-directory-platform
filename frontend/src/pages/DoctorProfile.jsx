import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export default function DoctorProfile() {
  const { id } = useParams();
  const { user } = useAuthStore();
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const mockDoctors = {
    1: { name: 'Dr. Raman Kumar', spec: 'Paediatric Neurologist', city: 'Karachi', rating: 4.8, reviews: 1518, fee: 2500, exp: 18, 
         bio: 'Dr. Raman Kumar (F.C.P.S Pediatrics). He completed his MBBS from Baqai Medical University in 2007 and FCPS from Aga Khan University in 2015. He did his fellowship of Pediatric Neurology from Aga Khan University Hospital, Karachi. He is experienced in providing care for infants and children with all types of neurological and developmental disorders like autism and neuro behavioral disorders, epilepsy, functional impairments in cerebral palsy, CNS infections, inflammatory conditions of the brain, movement disorders, evaluating and managing childhood headaches.',
         qualification: ['MBBS - Baqai Medical University (2007)', 'FCPS - Aga Khan University (2015)', 'Fellowship Pediatric Neurology - AKUH'],
         available: ['Physical', 'Virtual'] },
    2: { name: 'Dr. Arit Parkash', spec: 'Pediatric Gastroenterologist', city: 'Karachi', rating: 4.9, reviews: 856, fee: 3000, exp: 16,
         bio: 'Professor Dr. Arit Parkash is a competent and experienced child specialist, with 16 years of work experience in Paediatric Medicine and 10 years of experience in Paediatric Gastroenterology, Hepatology and Nutrition as sub-speciality. Dr. Parkash performs both Upper and Lower Gastrointestinal Endoscopies in children.',
         qualification: ['MBBS', 'FCPS Pediatrics', 'Fellowship in Pediatric Gastroenterology'],
         available: ['Physical', 'Virtual'] }
  };

  const doctor = mockDoctors[id] || mockDoctors[1];

  const mockReviews = [
    { id: 1, name: 'Ahmed Khan', rating: 5, comment: 'Excellent doctor! Very patient with children and explains everything clearly.', date: '2 weeks ago' },
    { id: 2, name: 'Fatima Ali', rating: 5, comment: 'Highly recommended. My son showed great improvement under his care.', date: '1 month ago' },
    { id: 3, name: 'Hassan Raza', rating: 4, comment: 'Good experience overall. Wait time was a bit long but worth it.', date: '1 month ago' },
    { id: 4, name: 'Ayesha Malik', rating: 5, comment: 'Very professional and caring. Best pediatric neurologist in Karachi.', date: '2 months ago' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Review submitted! (Demo mode - not saved to database)');
    setNewReview({ rating: 5, comment: '' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/doctors" className="text-blue-600 hover:underline mb-4 inline-block">← Back to Doctors</Link>
      
      <div className="bg-white rounded-lg shadow p-8 mb-8">
        <div className="flex items-start gap-6 mb-6">
          <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-6xl">👨‍⚕️</span>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{doctor.name}</h1>
            <p className="text-xl text-blue-600 mb-3">{doctor.spec}</p>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center">
                <span className="text-yellow-500 text-xl">★</span>
                <span className="ml-1 font-semibold">{doctor.rating}</span>
                <span className="ml-1 text-gray-500">({doctor.reviews} reviews)</span>
              </div>
              <span className="text-gray-600">📍 {doctor.city}</span>
            </div>
            <div className="flex gap-3">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Book Appointment
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition">
                Video Consultation
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="text-gray-600 text-sm">Experience</p>
            <p className="font-semibold">{doctor.exp} years</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Consultation Fee</p>
            <p className="font-semibold">Rs. {doctor.fee}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Available For</p>
            <p className="font-semibold">{doctor.available.join(' / ')}</p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-3">About</h2>
          <p className="text-gray-700 leading-relaxed">{doctor.bio}</p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">Qualifications</h2>
          <ul className="space-y-2">
            {doctor.qualification.map((qual, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span className="text-gray-700">{qual}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold mb-6">Patient Reviews ({mockReviews.length})</h2>
        
        {user ? (
          <form onSubmit={handleSubmit} className="mb-8 p-6 bg-blue-50 rounded-lg">
            <h3 className="font-semibold mb-4">Write a Review</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Rating</label>
              <select value={newReview.rating} onChange={(e) => setNewReview({...newReview, rating: e.target.value})}
                className="px-4 py-2 border rounded-lg">
                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars {'★'.repeat(n)}</option>)}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Your Review</label>
              <textarea value={newReview.comment} onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                placeholder="Share your experience..." className="w-full px-4 py-2 border rounded-lg" rows="4" required />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Submit Review
            </button>
          </form>
        ) : (
          <div className="mb-8 p-6 bg-gray-50 rounded-lg text-center">
            <p className="text-gray-600 mb-4">Please login to write a review</p>
            <Link to="/login" className="text-blue-600 hover:underline">Login here</Link>
          </div>
        )}

        <div className="space-y-6">
          {mockReviews.map(review => (
            <div key={review.id} className="border-b pb-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-yellow-500">{'★'.repeat(review.rating)}</span>
                    <span className="text-gray-400 ml-1">{'★'.repeat(5-review.rating)}</span>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
