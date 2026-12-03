import { useState } from 'react';
import useAuthStore from '../store/authStore';
import axios from 'axios';

export default function Dashboard() {
  const { user, token } = useAuthStore();
  const [profile, setProfile] = useState({
    specialization: '', qualification: '', experience: '', bio: '', city: '', consultationFee: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/doctors', profile, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Profile created successfully');
    } catch (error) {
      alert('Error creating profile');
    }
  };

  if (!user) return <div className="text-center py-8">Please login</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      {user.role === 'doctor' && (
        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-6">Create/Update Profile</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Specialization" value={profile.specialization}
              onChange={(e) => setProfile({...profile, specialization: e.target.value})}
              className="w-full px-4 py-2 border rounded mb-4" required />
            <input type="text" placeholder="Qualification" value={profile.qualification}
              onChange={(e) => setProfile({...profile, qualification: e.target.value})}
              className="w-full px-4 py-2 border rounded mb-4" />
            <input type="number" placeholder="Experience (years)" value={profile.experience}
              onChange={(e) => setProfile({...profile, experience: e.target.value})}
              className="w-full px-4 py-2 border rounded mb-4" />
            <textarea placeholder="Bio" value={profile.bio}
              onChange={(e) => setProfile({...profile, bio: e.target.value})}
              className="w-full px-4 py-2 border rounded mb-4" rows="4" />
            <input type="text" placeholder="City" value={profile.city}
              onChange={(e) => setProfile({...profile, city: e.target.value})}
              className="w-full px-4 py-2 border rounded mb-4" />
            <input type="number" placeholder="Consultation Fee" value={profile.consultationFee}
              onChange={(e) => setProfile({...profile, consultationFee: e.target.value})}
              className="w-full px-4 py-2 border rounded mb-4" />
            <button type="submit" className="bg-primary text-white px-6 py-2 rounded hover:bg-blue-700">
              Save Profile
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
