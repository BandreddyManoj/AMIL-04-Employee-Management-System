import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Hardcoded admin credentials
const ADMIN_CREDENTIALS = {
  email: 'admin@gmail.com',
  password: 'admin',
  role: 'ADMIN',
  name: 'Administrator',
  avatar: null,
  id: 'admin-001',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage
    const stored = localStorage.getItem('ems_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { localStorage.removeItem('ems_user'); }
    }
    setLoading(false);
  }, []);

  const loginAdmin = (email, password) => {
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminUser = { ...ADMIN_CREDENTIALS };
      setUser(adminUser);
      localStorage.setItem('ems_user', JSON.stringify(adminUser));
      return { success: true };
    }
    return { success: false, message: 'Invalid admin credentials. Use admin@gmail.com / admin' };
  };

  const loginEmployee = (employeeData) => {
    // employeeData comes from the registration/login form
    const empUser = { ...employeeData, role: 'EMPLOYEE' };
    setUser(empUser);
    localStorage.setItem('ems_user', JSON.stringify(empUser));

    // Also save to employees list
    const employees = JSON.parse(localStorage.getItem('ems_employees') || '[]');
    const exists = employees.find(e => e.email === employeeData.email);
    if (!exists) {
      employees.push({ ...empUser, id: `EMP-${String(employees.length + 1).padStart(6, '0')}`, status: 'ACTIVE' });
      localStorage.setItem('ems_employees', JSON.stringify(employees));
    }
    return { success: true };
  };

  const registerEmployee = (data) => {
    const employees = JSON.parse(localStorage.getItem('ems_employees') || '[]');
    const exists = employees.find(e => e.email === data.email);
    if (exists) return { success: false, message: 'Email already registered. Please login.' };

    const newEmp = {
      ...data,
      id: `EMP-${String(employees.length + 1).padStart(6, '0')}`,
      role: 'EMPLOYEE',
      status: 'ACTIVE',
      joinDate: new Date().toISOString().split('T')[0],
    };
    employees.push(newEmp);
    localStorage.setItem('ems_employees', JSON.stringify(employees));
    return { success: true, employee: newEmp };
  };

  const checkEmployeeExists = (email) => {
    const employees = JSON.parse(localStorage.getItem('ems_employees') || '[]');
    return employees.find(e => e.email === email) || null;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ems_user');
  };

  const isAdmin = () => user?.role === 'ADMIN';
  const isEmployee = () => user?.role === 'EMPLOYEE';

  return (
    <AuthContext.Provider value={{
      user, loading, loginAdmin, loginEmployee, registerEmployee,
      checkEmployeeExists, logout, isAdmin, isEmployee,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
