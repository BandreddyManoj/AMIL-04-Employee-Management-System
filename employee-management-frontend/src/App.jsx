import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider as MUIThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { Toaster } from 'react-hot-toast';

import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ThemeProvider, useTheme } from './context/ThemeContext.jsx';
import { darkTheme, lightTheme } from './theme/theme.js';

import Landing from './pages/Landing/Landing.jsx';
import LoginSelect from './pages/Login/LoginSelect.jsx';
import AdminLogin from './pages/Login/AdminLogin.jsx';
import EmployeeLogin from './pages/Login/EmployeeLogin.jsx';
import AdminDashboard from './pages/Dashboard/AdminDashboard.jsx';
import EmployeeDashboard from './pages/Dashboard/EmployeeDashboard.jsx';
import EmployeeList from './pages/Employee/EmployeeList.jsx';
import AddEmployee from './pages/Employee/AddEmployee.jsx';
import EmployeeDetails from './pages/Employee/EmployeeDetails.jsx';
import Department from './pages/Department/Department.jsx';
import Attendance from './pages/Attendance/Attendance.jsx';
import Leaves from './pages/Leaves/Leaves.jsx';
import Payroll from './pages/Payroll/Payroll.jsx';
import Projects from './pages/Projects/Projects.jsx';
import Training from './pages/Training/Training.jsx';
import Performance from './pages/Performance/Performance.jsx';
import Loader from './components/Loader/Loader.jsx';

function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}

function ThemedApp() {
  const { mode } = useTheme();
  const theme = mode === 'dark' ? darkTheme : lightTheme;

  return (
    <MUIThemeProvider theme={theme}>
      <CssBaseline />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1E293B',
            color: '#F1F5F9',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            fontFamily: "'Inter', sans-serif",
          },
          success: { iconTheme: { primary: '#22C55E', secondary: '#0F172A' } },
          error: { iconTheme: { primary: '#EF4444', secondary: '#0F172A' } },
        }}
      />
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<LoginSelect />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/login/employee" element={<EmployeeLogin />} />

          {/* Admin Protected */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/employees" element={
            <ProtectedRoute role="ADMIN"><EmployeeList /></ProtectedRoute>
          } />
          <Route path="/admin/employees/add" element={
            <ProtectedRoute role="ADMIN"><AddEmployee /></ProtectedRoute>
          } />
          <Route path="/admin/employees/:id" element={
            <ProtectedRoute role="ADMIN"><EmployeeDetails /></ProtectedRoute>
          } />
          <Route path="/admin/departments" element={
            <ProtectedRoute role="ADMIN"><Department /></ProtectedRoute>
          } />
          <Route path="/admin/attendance" element={
            <ProtectedRoute role="ADMIN"><Attendance /></ProtectedRoute>
          } />
          <Route path="/admin/leaves" element={
            <ProtectedRoute role="ADMIN"><Leaves /></ProtectedRoute>
          } />
          <Route path="/admin/payroll" element={
            <ProtectedRoute role="ADMIN"><Payroll /></ProtectedRoute>
          } />
          <Route path="/admin/projects" element={
            <ProtectedRoute role="ADMIN"><Projects /></ProtectedRoute>
          } />
          <Route path="/admin/training" element={
            <ProtectedRoute role="ADMIN"><Training /></ProtectedRoute>
          } />
          <Route path="/admin/performance" element={
            <ProtectedRoute role="ADMIN"><Performance /></ProtectedRoute>
          } />

          {/* Employee Protected */}
          <Route path="/employee/dashboard" element={
            <ProtectedRoute role="EMPLOYEE"><EmployeeDashboard /></ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MUIThemeProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ThemedApp />
      </AuthProvider>
    </ThemeProvider>
  );
}
