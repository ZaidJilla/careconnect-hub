import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const ROLE_STYLES = {
  Patient: 'bg-sky-100 text-sky-700',
  Provider: 'bg-green-100 text-green-700',
  Admin: 'bg-purple-100 text-purple-700',
};

function BellIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    </svg>
  );
}

function getPendingCount(user, requests, appointments) {
  if (!user) return 0;
  if (user.role === 'Patient') {
    return appointments.filter(
      (a) => a.patientEmail === user.email && a.status === 'Pending'
    ).length;
  }
  if (user.role === 'Provider' || user.role === 'Admin') {
    return requests.filter((r) => r.status === 'Pending').length;
  }
  return 0;
}

export default function Navbar() {
  const { user, requests, appointments, logout } = useApp();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 0);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleLogout() {
    logout();
    navigate('/');
  }

  const pendingCount = getPendingCount(user, requests, appointments);
  const roleBadgeClass = user ? (ROLE_STYLES[user.role] ?? 'bg-gray-100 text-gray-700') : '';

  return (
    <nav
      className={`sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3 transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-none'
      }`}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <span className="text-[#0EA5E9] font-bold text-lg tracking-tight">CareConnect Hub</span>

        {user && (
          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <div className="relative">
              <button
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                aria-label={`Notifications${pendingCount > 0 ? ` — ${pendingCount} pending` : ''}`}
              >
                <BellIcon />
              </button>
              {pendingCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1 leading-none pointer-events-none">
                  {pendingCount > 99 ? '99+' : pendingCount}
                </span>
              )}
            </div>

            {/* Role badge */}
            <span
              className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${roleBadgeClass}`}
            >
              {user.role}
            </span>

            {/* Email */}
            <span className="text-sm text-gray-500 hidden sm:block">{user.email}</span>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-red-500 transition-colors"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
