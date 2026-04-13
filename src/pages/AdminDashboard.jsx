import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';

const MOCK_USERS = [
  { email: 'patient@care.com',  role: 'Patient'  },
  { email: 'provider@care.com', role: 'Provider' },
  { email: 'admin@care.com',    role: 'Admin'    },
];

const HIGH_URGENCY = new Set(['High', 'Emergency']);

function StatCard({ label, value }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <p className="text-3xl font-bold text-[#0F172A]">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const { user, requests, appointments } = useApp();
  const [highUrgencyOnly, setHighUrgencyOnly] = useState(false);

  const pendingCount   = appointments.filter((a) => a.status === 'Pending').length;
  const highUrgCount   = requests.filter((r) => HIGH_URGENCY.has(r.urgency)).length;
  const displayedReqs  = highUrgencyOnly
    ? requests.filter((r) => HIGH_URGENCY.has(r.urgency))
    : requests;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0F172A]">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1 text-sm">System overview · {user?.email}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Requests"    value={requests.length} />
          <StatCard label="Appointments"      value={appointments.length} />
          <StatCard label="Pending"           value={pendingCount} />
          <StatCard label="High Urgency"      value={highUrgCount} />
        </div>

        {/* Users */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-3">All Users</h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Role</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_USERS.map((u) => (
                  <tr key={u.email} className="border-b border-gray-50 last:border-0">
                    <td className="px-4 py-3 text-[#0F172A]">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-[#0EA5E9]">
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Requests */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-[#0F172A]">All Requests</h2>
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={highUrgencyOnly}
                onChange={(e) => setHighUrgencyOnly(e.target.checked)}
                className="rounded border-gray-300 text-[#0EA5E9] focus:ring-[#0EA5E9]"
              />
              High urgency only
            </label>
          </div>

          {displayedReqs.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400 text-sm">
              No requests found.
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Service</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Urgency</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {[...displayedReqs].reverse().map((req) => (
                    <tr key={req.id} className="border-b border-gray-50 last:border-0">
                      <td className="px-4 py-3 font-medium text-[#0F172A]">{req.serviceType}</td>
                      <td className="px-4 py-3 text-gray-500">{req.urgency}</td>
                      <td className="px-4 py-3"><StatusBadge status={req.status} /></td>
                      <td className="px-4 py-3 text-gray-500 hidden md:table-cell max-w-xs truncate">{req.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
