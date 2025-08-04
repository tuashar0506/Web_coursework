import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, MapPin, Search, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    doctor_id: '',
    hospital_id: '',
    appointment_date: '',
    appointment_time: '',
    reason: ''
  });

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setAppointments([
        {
          id: 1,
          doctor_name: 'Dr. Sarah Smith',
          hospital_name: 'City General Hospital',
          date: '2024-01-15',
          time: '14:00',
          status: 'confirmed',
          reason: 'Regular checkup'
        },
        {
          id: 2,
          doctor_name: 'Dr. Michael Johnson',
          hospital_name: 'Medical Center',
          date: '2024-01-20',
          time: '10:30',
          status: 'pending',
          reason: 'Consultation'
        }
      ]);
      setDoctors([
        { id: 1, name: 'Dr. Sarah Smith', specialization: 'Cardiology' },
        { id: 2, name: 'Dr. Michael Johnson', specialization: 'Neurology' },
        { id: 3, name: 'Dr. Emily Davis', specialization: 'Pediatrics' }
      ]);
      setHospitals([
        { id: 1, name: 'City General Hospital', location: 'Downtown' },
        { id: 2, name: 'Medical Center', location: 'Westside' },
        { id: 3, name: 'Community Clinic', location: 'North District' }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    // Simulate booking appointment
    const newAppointment = {
      id: appointments.length + 1,
      doctor_name: doctors.find(d => d.id == bookingForm.doctor_id)?.name,
      hospital_name: hospitals.find(h => h.id == bookingForm.hospital_id)?.name,
      date: bookingForm.appointment_date,
      time: bookingForm.appointment_time,
      status: 'pending',
      reason: bookingForm.reason
    };
    setAppointments([...appointments, newAppointment]);
    setShowBookingForm(false);
    setBookingForm({
      doctor_id: '',
      hospital_id: '',
      appointment_date: '',
      appointment_time: '',
      reason: ''
    });
    toast.success('Appointment booked successfully!');
  };

  const cancelAppointment = (id) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
    toast.success('Appointment cancelled successfully!');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading appointments...</p>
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
              Appointments
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Manage your healthcare appointments
            </p>
          </div>
          <button
            onClick={() => setShowBookingForm(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Booking Form Modal */}
        {showBookingForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Book Appointment
                </h2>
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Doctor
                  </label>
                  <select
                    name="doctor_id"
                    value={bookingForm.doctor_id}
                    onChange={(e) => setBookingForm({...bookingForm, doctor_id: e.target.value})}
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Choose a doctor</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialization}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Hospital
                  </label>
                  <select
                    name="hospital_id"
                    value={bookingForm.hospital_id}
                    onChange={(e) => setBookingForm({...bookingForm, hospital_id: e.target.value})}
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Choose a hospital</option>
                    {hospitals.map(hospital => (
                      <option key={hospital.id} value={hospital.id}>
                        {hospital.name} - {hospital.location}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      name="appointment_date"
                      value={bookingForm.appointment_date}
                      onChange={(e) => setBookingForm({...bookingForm, appointment_date: e.target.value})}
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      name="appointment_time"
                      value={bookingForm.appointment_time}
                      onChange={(e) => setBookingForm({...bookingForm, appointment_time: e.target.value})}
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Reason for Visit
                  </label>
                  <textarea
                    name="reason"
                    value={bookingForm.reason}
                    onChange={(e) => setBookingForm({...bookingForm, reason: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Describe your symptoms or reason for visit"
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(false)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Book Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Appointments List */}
        <div className="grid gap-6">
          {appointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No appointments scheduled
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Book your first appointment to get started
              </p>
              <button
                onClick={() => setShowBookingForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Book Appointment
              </button>
            </div>
          ) : (
            appointments.map(appointment => (
              <div key={appointment.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <User className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {appointment.doctor_name}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-3 mb-2">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <p className="text-gray-600 dark:text-gray-300">
                        {appointment.hospital_name}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3 mb-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <p className="text-gray-600 dark:text-gray-300">
                        {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                      </p>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      <strong>Reason:</strong> {appointment.reason}
                    </p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    {appointment.status === 'pending' && (
                      <button
                        onClick={() => cancelAppointment(appointment.id)}
                        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                      >
                        Cancel
                      </button>
                    )}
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

export default Appointments; 