import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';

const SERVICE_TYPES = [
  'Primary Care',
  'Mental Health',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'Pediatrics',
  'Neurology',
  'Oncology',
  'Other',
];

const URGENCY_LEVELS = ['Low', 'Medium', 'High', 'Emergency'];

export default function RequestForm() {
  const { addRequest } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    serviceType: '',
    description: '',
    urgency: '',
    preferredTime: '',
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!form.serviceType) errs.serviceType = 'Please select a service type.';
    if (!form.description.trim()) errs.description = 'Please describe your issue.';
    if (!form.urgency) errs.urgency = 'Please select an urgency level.';
    if (!form.preferredTime) errs.preferredTime = 'Please select a preferred time.';
    return errs;
  }

  function handleChange(evt) {
    const { name, value } = evt.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleUrgency(level) {
    setForm((prev) => ({ ...prev, urgency: level }));
    if (errors.urgency) setErrors((prev) => ({ ...prev, urgency: undefined }));
  }

  function handleSubmit(evt) {
    evt.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    addRequest(form);
    navigate('/patient/chat');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate('/patient/dashboard')}
          className="text-sm text-gray-500 hover:text-[#0EA5E9] mb-5 flex items-center gap-1 transition-colors"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-2xl font-bold text-[#0F172A] mb-1">Submit a Request</h1>
        <p className="text-gray-500 text-sm mb-6">
          Tell us what you need — our AI will ask a few follow-up questions to find the right provider.
        </p>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
          {/* Service Type */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
              Service Type
            </label>
            <select
              name="serviceType"
              value={form.serviceType}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent"
            >
              <option value="">Select a service...</option>
              {SERVICE_TYPES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.serviceType && (
              <p className="text-red-500 text-xs mt-1">{errors.serviceType}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
              Describe Your Issue
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              placeholder="Describe your symptoms, concerns, or what you'd like help with..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-[#0F172A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent resize-none"
            />
            {errors.description && (
              <p className="text-red-500 text-xs mt-1">{errors.description}</p>
            )}
          </div>

          {/* Urgency */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
              Urgency
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {URGENCY_LEVELS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => handleUrgency(level)}
                  className={`py-2 rounded-lg text-sm font-medium border transition-colors ${
                    form.urgency === level
                      ? 'bg-[#0EA5E9] text-white border-[#0EA5E9]'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-[#0EA5E9] hover:text-[#0EA5E9]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
            {errors.urgency && (
              <p className="text-red-500 text-xs mt-1">{errors.urgency}</p>
            )}
          </div>

          {/* Preferred Time */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
              Preferred Appointment Time
            </label>
            <input
              type="datetime-local"
              name="preferredTime"
              value={form.preferredTime}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent"
            />
            {errors.preferredTime && (
              <p className="text-red-500 text-xs mt-1">{errors.preferredTime}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#0EA5E9] text-white py-3 rounded-lg font-semibold hover:bg-sky-600 transition-colors"
          >
            Continue to AI Intake →
          </button>
        </form>
      </div>
    </div>
  );
}
