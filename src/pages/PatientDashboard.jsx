import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';

export default function PatientDashboard() {
  const { user, requests, appointments } = useApp();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">My Requests</h1>
            <p className="text-gray-500 mt-1 text-sm">Welcome back, {user?.email}</p>
          </div>
          <button
            onClick={() => navigate('/patient/request')}
            className="bg-[#0EA5E9] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-sky-600 transition-colors sm:shrink-0"
          >
            + Submit New Request
          </button>
        </div>

        {/* Appointments */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-3">My Appointments</h2>
          {appointments.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <svg className="w-10 h-10 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-400 text-sm">No appointments yet.</p>
              <p className="text-gray-400 text-xs mt-1">Book a provider after completing AI intake.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {[...appointments].reverse().map((appt) => (
                <div key={appt.id} className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0F172A] truncate">{appt.providerName}</p>
                    <p className="text-sm text-gray-500 mt-0.5 truncate">{appt.specialty} · {appt.availability}</p>
                  </div>
                  <StatusBadge status={appt.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Requests list */}
        {requests.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <svg className="w-12 h-12 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-400 text-base">No requests yet.</p>
            <p className="text-gray-400 text-sm mt-1">
              Submit a request and we'll match you with the right provider.
            </p>
            <button
              onClick={() => navigate('/patient/request')}
              className="mt-5 bg-[#0EA5E9] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-sky-600 transition-colors"
            >
              Get Started
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {[...requests].reverse().map((req) => (
              <div key={req.id} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold text-[#0F172A]">{req.serviceType}</span>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{req.description}</p>
                    <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-400">
                      <span>
                        Urgency:{' '}
                        <span className="font-medium text-gray-500">{req.urgency}</span>
                      </span>
                      <span>
                        Preferred:{' '}
                        <span className="font-medium text-gray-500">
                          {new Date(req.preferredTime).toLocaleString([], {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
