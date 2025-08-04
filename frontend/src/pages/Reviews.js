import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Star, MessageSquare, ThumbsUp, Edit, Trash2, Plus } from 'lucide-react';
import { reviewsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Reviews = () => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({
    type: 'doctor',
    target_id: '',
    rating: 5,
    comment: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [reviewsRes, doctorsRes, hospitalsRes] = await Promise.all([
        reviewsAPI.getMyReviews(),
        reviewsAPI.getTopRatedDoctors(),
        reviewsAPI.getTopRatedHospitals()
      ]);

      setReviews(reviewsRes.data.reviews);
      setDoctors(doctorsRes.data.doctors);
      setHospitals(hospitalsRes.data.hospitals);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load reviews data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingReview) {
        await reviewsAPI.updateReview(editingReview.id, formData);
        toast.success('Review updated successfully');
      } else {
        await reviewsAPI.submitReview(formData);
        toast.success('Review submitted successfully');
      }
      
      setShowForm(false);
      setEditingReview(null);
      setFormData({
        type: 'doctor',
        target_id: '',
        rating: 5,
        comment: ''
      });
      loadData();
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('Failed to submit review');
    }
  };

  const handleEdit = (review) => {
    setEditingReview(review);
    setFormData({
      type: review.type,
      target_id: review.target_id,
      rating: review.rating,
      comment: review.comment
    });
    setShowForm(true);
  };

  const handleDelete = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await reviewsAPI.deleteReview(reviewId);
        toast.success('Review deleted successfully');
        loadData();
      } catch (error) {
        console.error('Error deleting review:', error);
        toast.error('Failed to delete review');
      }
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const getTargetName = (review) => {
    if (review.type === 'doctor') {
      const doctor = doctors.find(d => d.id === review.target_id);
      return doctor ? doctor.name : 'Unknown Doctor';
    } else {
      const hospital = hospitals.find(h => h.id === review.target_id);
      return hospital ? hospital.name : 'Unknown Hospital';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading reviews...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Reviews & Ratings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Share your experience with doctors and hospitals
          </p>
        </div>

        {/* Submit Review Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowForm(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Write a Review
          </button>
        </div>

        {/* Review Form */}
        {showForm && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {editingReview ? 'Edit Review' : 'Write a Review'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Review Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="input w-full"
                  >
                    <option value="doctor">Doctor</option>
                    <option value="hospital">Hospital</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {formData.type === 'doctor' ? 'Select Doctor' : 'Select Hospital'}
                  </label>
                  <select
                    value={formData.target_id}
                    onChange={(e) => setFormData({ ...formData, target_id: e.target.value })}
                    className="input w-full"
                    required
                  >
                    <option value="">Select {formData.type === 'doctor' ? 'Doctor' : 'Hospital'}</option>
                    {formData.type === 'doctor' 
                      ? doctors.map(doctor => (
                          <option key={doctor.id} value={doctor.id}>
                            {doctor.name} - {doctor.specialization}
                          </option>
                        ))
                      : hospitals.map(hospital => (
                          <option key={hospital.id} value={hospital.id}>
                            {hospital.name} - {hospital.location}
                          </option>
                        ))
                    }
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= formData.rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    {formData.rating} out of 5
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Comment
                </label>
                <textarea
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  className="input w-full h-24"
                  placeholder="Share your experience..."
                  required
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary">
                  {editingReview ? 'Update Review' : 'Submit Review'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingReview(null);
                    setFormData({
                      type: 'doctor',
                      target_id: '',
                      rating: 5,
                      comment: ''
                    });
                  }}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* My Reviews */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            My Reviews
          </h3>
          {reviews.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              You haven't written any reviews yet.
            </p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="badge badge-blue">
                          {review.type === 'doctor' ? 'Doctor' : 'Hospital'}
                        </span>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {getTargetName(review)}
                        </h4>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        {renderStars(review.rating)}
                        <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                          {review.rating}/5
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">
                        {review.comment}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(review)}
                        className="p-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="p-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Rated Doctors */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Top Rated Doctors
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.slice(0, 6).map((doctor) => (
              <div
                key={doctor.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                  {doctor.name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {doctor.specialization}
                </p>
                <div className="flex items-center gap-1 mb-2">
                  {renderStars(doctor.avg_rating || 0)}
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    ({doctor.review_count || 0} reviews)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Rated Hospitals */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Top Rated Hospitals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hospitals.slice(0, 6).map((hospital) => (
              <div
                key={hospital.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                  {hospital.name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {hospital.location}
                </p>
                <div className="flex items-center gap-1 mb-2">
                  {renderStars(hospital.avg_rating || 0)}
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    ({hospital.review_count || 0} reviews)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews; 