import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../store/authStore';

export default function AdminPanel() {
  const { user, token } = useAuthStore();
  const [pendingReviews, setPendingReviews] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchPendingReviews();
      fetchCategories();
    }
  }, [user]);

  const fetchPendingReviews = async () => {
    // Implementation would fetch pending reviews
  };

  const fetchCategories = async () => {
    const { data } = await axios.get('/api/categories');
    setCategories(data);
  };

  const approveReview = async (id) => {
    try {
      await axios.patch(`/api/reviews/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPendingReviews();
    } catch (error) {
      alert('Error approving review');
    }
  };

  if (user?.role !== 'admin') {
    return <div className="text-center py-8">Access denied</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Pending Reviews</h2>
          <p className="text-gray-600">Review moderation coming soon</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Categories</h2>
          <ul>
            {categories.map(cat => (
              <li key={cat._id} className="py-2 border-b">{cat.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
