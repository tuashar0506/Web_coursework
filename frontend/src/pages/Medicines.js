import React, { useState, useEffect } from 'react';
import { Pill, Search, MapPin, Clock, Phone, Star, X } from 'lucide-react';

const Medicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [showMedicineModal, setShowMedicineModal] = useState(false);

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setMedicines([
        {
          id: 1,
          name: 'Aspirin',
          generic_name: 'Acetylsalicylic acid',
          description: 'Pain reliever and fever reducer',
          dosage: '325-650mg every 4-6 hours',
          side_effects: 'Stomach upset, bleeding risk',
          category: 'Pain Relief',
          prescription_required: false
        },
        {
          id: 2,
          name: 'Ibuprofen',
          generic_name: 'Ibuprofen',
          description: 'Non-steroidal anti-inflammatory drug',
          dosage: '200-400mg every 4-6 hours',
          side_effects: 'Stomach irritation, kidney issues',
          category: 'Pain Relief',
          prescription_required: false
        },
        {
          id: 3,
          name: 'Amoxicillin',
          generic_name: 'Amoxicillin',
          description: 'Antibiotic for bacterial infections',
          dosage: '250-500mg three times daily',
          side_effects: 'Nausea, diarrhea, allergic reactions',
          category: 'Antibiotics',
          prescription_required: true
        }
      ]);
      setPharmacies([
        {
          id: 1,
          name: 'City Pharmacy',
          location: '123 Main Street, Downtown',
          phone: '+1-555-0123',
          hours: '8:00 AM - 10:00 PM',
          rating: 4.5,
          is_24_hour: false
        },
        {
          id: 2,
          name: 'Emergency Pharmacy',
          location: '456 Oak Avenue, Westside',
          phone: '+1-555-0456',
          hours: '24/7',
          rating: 4.8,
          is_24_hour: true
        },
        {
          id: 3,
          name: 'Community Drug Store',
          location: '789 Pine Street, North District',
          phone: '+1-555-0789',
          hours: '9:00 AM - 9:00 PM',
          rating: 4.2,
          is_24_hour: false
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.generic_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openMedicineDetails = (medicine) => {
    setSelectedMedicine(medicine);
    setShowMedicineModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading medicine information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Medicine Information
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Search for medicine details and find nearby pharmacies
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search medicines by name, generic name, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {/* Medicine List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredMedicines.map(medicine => (
            <div
              key={medicine.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => openMedicineDetails(medicine)}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <Pill className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {medicine.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {medicine.generic_name}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                {medicine.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {medicine.category}
                </span>
                {medicine.prescription_required && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                    Prescription Required
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pharmacies Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Nearby Pharmacies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pharmacies.map(pharmacy => (
              <div key={pharmacy.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {pharmacy.name}
                    </h3>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {pharmacy.rating}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {pharmacy.location}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {pharmacy.phone}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {pharmacy.hours}
                    </p>
                  </div>
                  {pharmacy.is_24_hour && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      24/7 Available
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Medicine Details Modal */}
        {showMedicineModal && selectedMedicine && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedMedicine.name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedMedicine.generic_name}
                  </p>
                </div>
                <button
                  onClick={() => setShowMedicineModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Description
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {selectedMedicine.description}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Dosage Information
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {selectedMedicine.dosage}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Side Effects
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {selectedMedicine.side_effects}
                  </p>
                </div>
                
                <div className="flex space-x-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {selectedMedicine.category}
                  </span>
                  {selectedMedicine.prescription_required && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                      Prescription Required
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Medicines; 