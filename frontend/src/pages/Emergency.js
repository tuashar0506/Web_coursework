import React, { useState, useEffect } from 'react';
import { AlertTriangle, Phone, MapPin, Clock, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const Emergency = () => {
  const [emergencyRequests, setEmergencyRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestForm, setRequestForm] = useState({
    location: '',
    description: '',
    urgency_level: 'medium',
    contact_number: ''
  });

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setEmergencyRequests([
        {
          id: 1,
          location: '123 Main Street, Downtown',
          description: 'Chest pain and difficulty breathing',
          urgency_level: 'high',
          status: 'in_progress',
          created_at: '2024-01-15T10:30:00',
          contact_number: '+1-555-0123'
        },
        {
          id: 2,
          location: '456 Oak Avenue, Westside',
          description: 'Minor injury from fall',
          urgency_level: 'medium',
          status: 'completed',
          created_at: '2024-01-14T15:45:00',
          contact_number: '+1-555-0456'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      id: emergencyRequests.length + 1,
      ...requestForm,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    setEmergencyRequests([newRequest, ...emergencyRequests]);
    setShowRequestForm(false);
    setRequestForm({
      location: '',
      description: '',
      urgency_level: 'medium',
      contact_number: ''
    });
    toast.success('Emergency request submitted successfully!');
  };

  const getUrgencyColor = (level) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'in_progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading emergency requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Emergency Services
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Request emergency medical assistance
            </p>
          </div>
          <button
            onClick={() => setShowRequestForm(true)}
            className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Request Emergency</span>
          </button>
        </div>

        {/* Emergency Contact Info */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h2 className="text-xl font-semibold text-red-900 dark:text-red-100">
              Emergency Contact
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm font-medium text-red-900 dark:text-red-100">Emergency Hotline</p>
                <p className="text-lg font-bold text-red-900 dark:text-red-100">100</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm font-medium text-red-900 dark:text-red-100">Lifelink Emergency</p>
                <p className="text-lg font-bold text-red-900 dark:text-red-100">+977 9812345623</p>
              </div>
            </div>
          </div>
        </div>

        {/* Request Form Modal */}
        {showRequestForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Emergency Request
                </h2>
                <button
                  onClick={() => setShowRequestForm(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Location
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="location"
                      value={requestForm.location}
                      onChange={(e) => setRequestForm({...requestForm, location: e.target.value})}
                      required
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Enter your location"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description of Emergency
                  </label>
                  <textarea
                    name="description"
                    value={requestForm.description}
                    onChange={(e) => setRequestForm({...requestForm, description: e.target.value})}
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Describe the emergency situation"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Urgency Level
                  </label>
                  <select
                    name="urgency_level"
                    value={requestForm.urgency_level}
                    onChange={(e) => setRequestForm({...requestForm, urgency_level: e.target.value})}
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="low">Low - Non-urgent</option>
                    <option value="medium">Medium - Urgent</option>
                    <option value="high">High - Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Contact Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      name="contact_number"
                      value={requestForm.contact_number}
                      onChange={(e) => setRequestForm({...requestForm, contact_number: e.target.value})}
                      required
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Your contact number"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowRequestForm(false)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Emergency Requests List */}
        <div className="grid gap-6">
          {emergencyRequests.length === 0 ? (
            <div className="text-center py-12">
              <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No emergency requests
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Submit an emergency request if you need immediate assistance
              </p>
              <button
                onClick={() => setShowRequestForm(true)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Request Emergency
              </button>
            </div>
          ) : (
            emergencyRequests.map(request => (
              <div key={request.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <MapPin className="w-5 h-5 text-red-600" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {request.location}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {request.description}
                    </p>
                    <div className="flex items-center space-x-3 mb-3">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <p className="text-gray-600 dark:text-gray-300">
                        {request.contact_number}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3 mb-3">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <p className="text-gray-600 dark:text-gray-300">
                        {new Date(request.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getUrgencyColor(request.urgency_level)}`}>
                      {request.urgency_level} urgency
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                      {request.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Emergency; 