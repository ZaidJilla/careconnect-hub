import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { matchProviders } from '../lib/claude.js';
import Navbar from '../components/Navbar';
import ProviderCard from '../components/ProviderCard';
import { useToast, Toast } from '../components/Toast';

const MOCK_PROVIDERS = [
  { name: 'Dr. Sarah Chen',      specialty: 'Primary Care',      rating: 4.9, availability: 'Today 2pm – 5pm' },
  { name: 'Dr. Marcus Williams', specialty: 'Internal Medicine',  rating: 4.7, availability: 'Tomorrow 9am – 12pm' },
  { name: 'Dr. Priya Kapoor',    specialty: 'Urgent Care',        rating: 4.8, availability: 'Today 4pm – 7pm' },
  { name: "Dr. James O'Brien",   specialty: 'Family Medicine',    rating: 4.6, availability: 'Thu 10am – 2pm' },
  { name: 'Dr. Aisha Okafor',    specialty: 'Cardiology',         rating: 4.9, availability: 'Fri 1pm – 4pm' },
  { name: 'Dr. Leo Nakamura',    specialty: 'Orthopedics',        rating: 4.5, availability: 'Tomorrow 3pm – 6pm' },
  { name: 'Dr. Elena Vasquez',   specialty: 'Neurology',          rating: 4.8, availability: 'Mon 9am – 1pm' },
  { name: 'Dr. Thomas Reed',     specialty: 'Dermatology',        rating: 4.6, availability: 'Wed 11am – 3pm' },
];

function Spinner() {
  return (
    <svg className="animate-spin h-5 w-5 text-[#0EA5E9]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

function ConfirmModal({ provider, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A]">Confirm Booking</h2>
          <p className="text-sm text-gray-500 mt-1">
            You're about to book an appointment with:
          </p>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
          <p className="font-semibold text-[#0F172A]">{provider.name}</p>
          <p className="text-sm text-gray-500">{provider.specialty}</p>
          <p className="text-sm text-[#0EA5E9] mt-1">{provider.availability}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(provider)}
            className="flex-1 bg-[#0EA5E9] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-sky-600 transition-colors"
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProviderMatch() {
  const { intakeSummary, addAppointment } = useApp();
  const navigate = useNavigate();
  const { toast, showToast } = useToast();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const called = useRef(false);

  useEffect(() => {
    if (!intakeSummary || called.current) return;
    called.current = true;
    fetchMatches();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function fetchMatches() {
    setLoading(true);
    setError(null);
    try {
      const top3 = await matchProviders(intakeSummary, MOCK_PROVIDERS);
      setProviders(top3.slice(0, 3));
    } catch {
      setError('Could not reach CareConnect AI. Please try again.');
      showToast('Failed to load provider matches.', 'error');
    } finally {
      setLoading(false);
    }
  }

  function handleConfirm(provider) {
    addAppointment({
      providerName: provider.name,
      specialty: provider.specialty,
      availability: provider.availability,
      intakeSummary,
    });
    setSelected(null);
    showToast(`Appointment booked with ${provider.name}!`, 'success');
    setTimeout(() => navigate('/patient/dashboard'), 1500);
  }

  if (!intakeSummary) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <p className="text-gray-500 mb-4">No intake summary found. Please complete the AI intake first.</p>
          <button
            onClick={() => navigate('/patient/chat')}
            className="text-[#0EA5E9] underline text-sm hover:text-sky-600"
          >
            Go to AI Intake
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0F172A]">Your Top Matches</h1>
          <p className="text-sm text-gray-500 mt-1">
            CareConnect AI selected these providers based on your intake.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Spinner />
            <p className="text-sm text-gray-500">CareConnect AI is thinking...</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 text-sm text-red-600 text-center">
            {error}
            <button onClick={fetchMatches} className="ml-2 underline hover:no-underline">
              Retry
            </button>
          </div>
        )}

        {/* Empty state after load */}
        {!loading && !error && providers.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <p className="text-gray-400 text-sm">No matches found. Try again or update your intake.</p>
            <button
              onClick={fetchMatches}
              className="mt-4 text-[#0EA5E9] underline text-sm hover:text-sky-600"
            >
              Retry
            </button>
          </div>
        )}

        {/* Provider cards */}
        {!loading && providers.length > 0 && (
          <div className="flex flex-col gap-4">
            {providers.map((p, i) => (
              <ProviderCard key={i} provider={p} onBook={setSelected} />
            ))}
          </div>
        )}
      </div>

      {selected && (
        <ConfirmModal
          provider={selected}
          onConfirm={handleConfirm}
          onCancel={() => setSelected(null)}
        />
      )}

      <Toast toast={toast} />
    </div>
  );
}
