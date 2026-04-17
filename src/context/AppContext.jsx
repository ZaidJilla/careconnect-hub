import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [intakeSummary, setIntakeSummary] = useState('');
  const [activityLog, setActivityLog] = useState([]);

  function addActivity(message) {
    setActivityLog((prev) =>
      [{ id: Date.now() + Math.random(), message, timestamp: new Date() }, ...prev].slice(0, 50)
    );
  }

  function login(email, role) {
    setUser({ email, role });
    addActivity(`${email} logged in as ${role}`);
  }

  function logout() {
    setUser(null);
  }

  function addRequest(request) {
    setRequests((prev) => [...prev, { id: Date.now(), status: 'Pending', ...request }]);
    addActivity(`${user?.email} submitted a ${request.serviceType} request`);
  }

  function updateRequestStatus(id, status) {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    addActivity(`Request status updated to ${status}`);
  }

  function addAppointment(appointment) {
    setAppointments((prev) => [
      ...prev,
      { id: Date.now(), status: 'Pending', patientEmail: user?.email, ...appointment },
    ]);
    addActivity(`${user?.email} booked an appointment`);
  }

  function updateAppointmentStatus(id, status) {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    addActivity(`Appointment status updated to ${status}`);
  }

  return (
    <AppContext.Provider
      value={{
        user,
        requests,
        appointments,
        intakeSummary,
        activityLog,
        setIntakeSummary,
        login,
        logout,
        addRequest,
        updateRequestStatus,
        addAppointment,
        updateAppointmentStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
