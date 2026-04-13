import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import { generatePatientSummary } from '../lib/claude.js';
import { useToast, Toast } from '../components/Toast';

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4 text-[#0EA5E9]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

const STATUS_ACTIONS = {
  Pending:   { label: 'Confirm Appointment', next: 'Confirmed', cls: 'bg-[#0EA5E9] hover:bg-sky-600 text-white',  toastMsg: 'Appointment confirmed!',       toastType: 'success' },
  Confirmed: { label: 'Mark Complete',       next: 'Completed', cls: 'bg-green-500 hover:bg-green-600 text-white', toastMsg: 'Appointment marked complete!', toastType: 'pending' },
};

export default function ProviderDashboard() {
  const { user, appointments, updateAppointmentStatus } = useApp();
  const { toast, showToast } = useToast();
  const [summaries, setSummaries]           = useState({});
  const [loadingSummary, setLoadingSummary] = useState({});

  async function handleLoadSummary(appt) {
    if (summaries[appt.id] !== undefined) return;
    setLoadingSummary((prev) => ({ ...prev, [appt.id]: true }));
    try {
      const text = await generatePatientSummary(appt);
      setSummaries((prev) => ({ ...prev, [appt.id]: text }));
    } catch {
      setSummaries((prev) => ({ ...prev, [appt.id]: 'Unable to generate summary.' }));
      showToast('Could not generate patient summary.', 'error');
    } finally {
      setLoadingSummary((prev) => ({ ...prev, [appt.id]: false }));
    }
  }

  function handleStatusUpdate(appt, action) {
    updateAppointmentStatus(appt.id, action.next);
    showToast(action.toastMsg, action.toastType);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0F172A]">Provider Dashboard</h1>
          <p className="text-gray-500 mt-1 text-sm">Welcome, {user?.email}</p>
        </div>

        {appointments.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <svg className="w-12 h-12 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-400 text-base">No appointments yet.</p>
            <p className="text-gray-400 text-sm mt-1">Patient bookings will appear here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {[...appointments].reverse().map((appt) => {
              const action = STATUS_ACTIONS[appt.status];
              return (
                <div key={appt.id} className="bg-white rounded-xl border border-gray-200 p-5">
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-semibold text-[#0F172A] truncate">{appt.patientEmail ?? 'Patient'}</p>
                      <p className="text-sm text-gray-500 mt-0.5 truncate">
                        {appt.specialty} · {appt.availability}
                      </p>
                    </div>
                    <StatusBadge status={appt.status} />
                  </div>

                  {/* AI Patient Summary */}
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    {summaries[appt.id] === undefined ? (
                      <button
                        onClick={() => handleLoadSummary(appt)}
                        disabled={loadingSummary[appt.id]}
                        className="flex items-center gap-2 text-xs font-semibold text-[#0EA5E9] hover:underline disabled:opacity-60"
                      >
                        {loadingSummary[appt.id] ? (
                          <>
                            <Spinner />
                            <span>CareConnect AI is thinking...</span>
                          </>
                        ) : (
                          '+ View AI Patient Summary'
                        )}
                      </button>
                    ) : (
                      <div className="bg-sky-50 border border-sky-100 rounded-lg px-4 py-3">
                        <p className="text-xs font-semibold text-[#0EA5E9] mb-1">AI Patient Summary</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{summaries[appt.id]}</p>
                      </div>
                    )}
                  </div>

                  {/* Action button */}
                  {action && (
                    <div className="mt-3 flex justify-end">
                      <button
                        onClick={() => handleStatusUpdate(appt, action)}
                        className={`${action.cls} text-sm font-semibold px-4 py-2 rounded-lg transition-colors`}
                      >
                        {action.label}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Toast toast={toast} />
    </div>
  );
}
