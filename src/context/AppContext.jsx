import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);             // { email, role }
  const [requests, setRequests] = useState([]);       // patient service requests
  const [appointments, setAppointments] = useState([]); // booked appointments
  const [intakeSummary, setIntakeSummary] = useState(''); // structured AI intake summary

  function login(email, role) {
    setUser({ email, role });
  }

  function logout() {
    setUser(null);
  }

  function addRequest(request) {
    setRequests((prev) => [...prev, { id: Date.now(), status: 'Pending', ...request }]);
  }

  function updateRequestStatus(id, status) {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  }

  function addAppointment(appointment) {
    setAppointments((prev) => [
      ...prev,
      { id: Date.now(), status: 'Pending', patientEmail: user?.email, ...appointment },
    ]);
  }

  function updateAppointmentStatus(id, status) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  }

  return (
    <AppContext.Provider
      value={{
        user,
        requests,
        appointments,
        intakeSummary,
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
