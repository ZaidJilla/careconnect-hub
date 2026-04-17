import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';
import DashboardSkeleton, { SkeletonStatCards } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

const MOCK_USERS = [
  { email: 'patient@care.com',  role: 'Patient'  },
  { email: 'provider@care.com', role: 'Provider' },
  { email: 'admin@care.com',    role: 'Admin'    },
];

const HIGH_URGENCY = new Set(['High', 'Emergency']);

const STATUS_STYLES = {
  Pending:   'bg-yellow-100 text-yellow-800',
  Confirmed: 'bg-green-100 text-green-800',
  Completed: 'bg-red-100 text-red-800',
  Declined:  'bg-red-100 text-red-800',
};

const STATUSES = ['Pending', 'Confirmed', 'Completed', 'Declined'];

function fmtTime(date) {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <p className="text-3xl font-bold text-[#0F172A]">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function ActivityFeed({ log }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 sticky top-4">
      <h2 className="text-base font-semibold text-[#0F172A] mb-3">Live Activity</h2>
      {log.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-8">No activity yet.</p>
      ) : (
        <ul className="divide-y divide-gray-50">
          {log.slice(0, 10).map((e) => (
            <li key={e.id} className="py-2.5">
              <p className="text-xs text-[#0F172A] leading-snug">{e.message}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{fmtTime(e.timestamp)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const { user, requests, appointments, updateRequestStatus, activityLog } = useApp();
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const today = new Date();
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const isSameDay = (ts) => {
    const d = new Date(ts);
    return d.getFullYear() === today.getFullYear() &&
      d.getMonth() === today.getMonth() &&
      d.getDate() === today.getDate();
  };

  const pendingReqs    = requests.filter((r) => r.status === 'Pending').length;
  const confirmedToday = appointments.filter((a) => a.status === 'Confirmed' && isSameDay(a.id)).length;
  const completedWeek  = requests.filter((r) => r.status === 'Completed' && new Date(r.id) >= weekAgo).length;

  const filteredUsers = MOCK_USERS.filter(
    (u) =>
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  const displayedReqs = tab === 'urgent'
    ? requests.filter((r) => HIGH_URGENCY.has(r.urgency))
    : requests;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8 page-enter">

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0F172A]">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1 text-sm">System overview · {user?.email}</p>
        </div>

        {loading ? (
          <>
            <SkeletonStatCards />
            <DashboardSkeleton cards={4} />
          </>
        ) : (<>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Users"         value={MOCK_USERS.length} />
          <StatCard label="Pending Requests"    value={pendingReqs} />
          <StatCard label="Confirmed Today"     value={confirmedToday} />
          <StatCard label="Completed This Week" value={completedWeek} />
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 min-w-0 space-y-8">

            {/* Users table with search */}
            <section>
              <h2 className="text-lg font-semibold text-[#0F172A] mb-3">All Users</h2>
              <input
                type="text"
                placeholder="Search by email or role…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mb-3 w-full sm:w-72 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
              />
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-[320px]">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50">
                        <th className="text-left px-4 py-3 font-semibold text-gray-600">Email</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-600">Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.length === 0 ? (
                        <tr>
                          <td colSpan={2} className="px-4 py-6 text-center text-sm text-gray-400">
                            No users match.
                          </td>
                        </tr>
                      ) : filteredUsers.map((u) => (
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
              </div>
            </section>

            {/* Requests table with tabs + status override */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-lg font-semibold text-[#0F172A] mr-1">All Requests</h2>
                <button
                  onClick={() => setTab('all')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    tab === 'all' ? 'bg-[#0EA5E9] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setTab('urgent')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    tab === 'urgent' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  High Urgency
                </button>
              </div>

              {displayedReqs.length === 0 ? (
                <EmptyState
                  icon={tab === 'urgent' ? 'search' : 'document'}
                  title={tab === 'urgent' ? 'No high-urgency requests.' : 'No requests yet.'}
                  message={tab === 'urgent' ? 'All clear — no urgent cases right now.' : 'Patient requests will appear here once submitted.'}
                />
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm min-w-[480px]">
                      <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">Service</th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">Urgency</th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[...displayedReqs].reverse().map((req) => {
                          const urgent = HIGH_URGENCY.has(req.urgency);
                          return (
                            <tr
                              key={req.id}
                              className={`border-b border-gray-50 last:border-0 ${urgent && tab === 'urgent' ? 'bg-red-50' : ''}`}
                            >
                              <td className="px-4 py-3 font-medium text-[#0F172A]">{req.serviceType}</td>
                              <td className={`px-4 py-3 ${urgent ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                                {req.urgency}
                              </td>
                              <td className="px-4 py-3">
                                <select
                                  value={req.status}
                                  onChange={(e) => updateRequestStatus(req.id, e.target.value)}
                                  className={`text-xs font-medium px-2.5 py-0.5 rounded-full border-0 cursor-pointer appearance-none focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] ${STATUS_STYLES[req.status] ?? 'bg-gray-100 text-gray-600'}`}
                                >
                                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                                </select>
                              </td>
                              <td className="px-4 py-3 text-gray-500 hidden md:table-cell max-w-xs truncate">
                                {req.description}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>

          </div>

          {/* Live activity feed */}
          <div className="w-full lg:w-72 shrink-0">
            <ActivityFeed log={activityLog} />
          </div>
        </div>

        </>)}
      </div>
    </div>
  );
}
