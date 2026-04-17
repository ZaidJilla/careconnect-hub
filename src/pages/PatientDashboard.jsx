import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import DashboardSkeleton from '../components/Skeleton';
import { useToast, Toast } from '../components/Toast';

export default function PatientDashboard() {
  const { user, requests, appointments, updateAppointmentStatus } = useApp();
  const navigate = useNavigate();
  const { toast, showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  function handleCancelConfirm() {
    updateAppointmentStatus(cancelTarget.id, 'Declined');
    showToast('Appointment cancelled.', 'error');
    setCancelTarget(null);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8 page-enter">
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

        {loading ? (
          <>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">My Appointments</h2>
            <DashboardSkeleton cards={2} />
            <div className="mt-8">
              <DashboardSkeleton cards={3} />
            </div>
          </>
        ) : (
          <>
            {/* Appointments */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-[#0F172A] mb-3">My Appointments</h2>
              {appointments.length === 0 ? (
                <EmptyState
                  icon="calendar"
                  title="No appointments yet."
                  message="Book a provider after completing AI intake."
                />
              ) : (
                <div className="space-y-3">
                  {[...appointments].reverse().map((appt) => (
                    <div
                      key={appt.id}
                      className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#0F172A] truncate">{appt.providerName}</p>
                        <p className="text-sm text-gray-500 mt-0.5 truncate">
                          {appt.specialty} · {appt.availability}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <StatusBadge status={appt.status} />
                        {(appt.status === 'Pending' || appt.status === 'Confirmed') && (
                          <button
                            onClick={() => setCancelTarget(appt)}
                            className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Requests list */}
            {requests.length === 0 ? (
              <EmptyState
                icon="document"
                title="No requests yet."
                message="Submit a request and we'll match you with the right provider."
                action="Get Started"
                onAction={() => navigate('/patient/request')}
              />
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
          </>
        )}
      </div>

      <ConfirmModal
        isOpen={!!cancelTarget}
        title="Cancel Appointment"
        message="Are you sure you want to cancel this appointment?"
        confirmLabel="Yes, Cancel"
        cancelLabel="Keep It"
        onConfirm={handleCancelConfirm}
        onCancel={() => setCancelTarget(null)}
      />
      <Toast toast={toast} />
    </div>
  );
}
