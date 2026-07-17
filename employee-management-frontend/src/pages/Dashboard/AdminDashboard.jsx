import React, { useState, useEffect } from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar, Chip } from '@mui/material';
import { FiUsers, FiClock, FiCalendar, FiDollarSign, FiAward, FiPlus, FiGrid } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';
import DashboardCard from '../../components/DashboardCard/DashboardCard.jsx';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    // Load local storage pools or set initial mocks
    const savedEmployees = JSON.parse(localStorage.getItem('ems_employees') || '[]');
    if (savedEmployees.length === 0) {
      const initialMocks = [
        { id: 'EMP-000001', firstName: 'John', lastName: 'Doe', email: 'john@ems.com', phone: '9876543210', department: 'Engineering', designation: 'Senior Developer', gender: 'MALE', status: 'ACTIVE', joinDate: '2026-01-10' },
        { id: 'EMP-000002', firstName: 'Jane', lastName: 'Smith', email: 'jane@ems.com', phone: '9876543211', department: 'HR', designation: 'HR Lead', gender: 'FEMALE', status: 'ACTIVE', joinDate: '2026-02-15' },
        { id: 'EMP-000003', firstName: 'Mike', lastName: 'Johnson', email: 'mike@ems.com', phone: '9876543212', department: 'Finance', designation: 'Accountant', gender: 'MALE', status: 'ACTIVE', joinDate: '2026-03-01' },
      ];
      localStorage.setItem('ems_employees', JSON.stringify(initialMocks));
      setEmployees(initialMocks);
    } else {
      setEmployees(savedEmployees);
    }

    setDepartments(['Engineering', 'Human Resources', 'Finance', 'Product Management', 'Sales & Marketing']);
  }, []);

  // Growth Trend Chart Data
  const growthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        fill: true,
        label: 'Employee Growth',
        data: [12, 19, 32, 54, 76, employees.length > 0 ? employees.length : 95],
        borderColor: '#2563EB',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        tension: 0.4,
      },
    ],
  };

  // Department distribution
  const deptData = {
    labels: ['Engineering', 'HR', 'Finance', 'Product', 'Sales'],
    datasets: [
      {
        data: [45, 15, 10, 20, 10],
        backgroundColor: ['#2563EB', '#7C3AED', '#22C55E', '#F59E0B', '#EF4444'],
        borderWidth: 0,
      },
    ],
  };

  // Attendance bar chart
  const attendanceData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Present %',
        data: [95, 98, 92, 96, 94],
        backgroundColor: '#7C3AED',
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' } },
    },
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="HR Command Center" />

        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Dashboard Stats */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <DashboardCard
                title="Total Workforce"
                value={employees.length}
                icon={<FiUsers size={22} />}
                trend="+12% Since Last Month"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <DashboardCard
                title="Active Departments"
                value={departments.length}
                icon={<FiGrid size={22} />}
                trend="Healthy Coverage"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <DashboardCard
                title="Avg Attendance"
                value="96.5%"
                icon={<FiClock size={22} />}
                trend="+1.2% Daily Average"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <DashboardCard
                title="Pending Leaves"
                value="4 Request(s)"
                icon={<FiCalendar size={22} />}
                trend="Needs review"
                trendColor="var(--warning)"
              />
            </Grid>
          </Grid>

          {/* Quick Actions */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
              Workforce Analytics
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<FiPlus />}
              onClick={() => navigate('/admin/employees/add')}
              sx={{ borderRadius: 3, px: 3 }}
            >
              Add Employee
            </Button>
          </Box>

          {/* Charts Row */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Card className="glass-card" sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Workforce Growth</Typography>
                <Box sx={{ height: 220 }}>
                  <Line data={growthData} options={chartOptions} />
                </Box>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card className="glass-card" sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Weekly Attendance Rate</Typography>
                <Box sx={{ height: 220 }}>
                  <Bar data={attendanceData} options={chartOptions} />
                </Box>
              </Card>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            {/* Recent Hires */}
            <Grid item xs={12} md={8}>
              <Card className="glass-card" sx={{ p: 3, height: '100%' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Recent Onboardings</Typography>
                <TableContainer component={Paper} sx={{ background: 'transparent', boxShadow: 'none' }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ '& th': { borderBottom: '1px solid rgba(255,255,255,0.06)', color: 'text.secondary', fontWeight: 600 } }}>
                        <TableCell>Employee</TableCell>
                        <TableCell>Department</TableCell>
                        <TableCell>Designation</TableCell>
                        <TableCell>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {employees.slice(-3).map((emp, idx) => (
                        <TableRow key={idx} sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.04)' } }}>
                          <TableCell sx={{ display: 'flex', alignItems: 'center', gap: 1.5, border: 'none' }}>
                            <Avatar sx={{ bgcolor: 'var(--secondary)', width: 32, height: 32, fontSize: '0.8rem' }}>
                              {emp.firstName[0]}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>{emp.firstName} {emp.lastName}</Typography>
                              <Typography variant="caption" color="text.secondary">{emp.email}</Typography>
                            </Box>
                          </TableCell>
                          <TableCell>{emp.department}</TableCell>
                          <TableCell>{emp.designation}</TableCell>
                          <TableCell>
                            <Chip label={emp.status} color="success" size="small" sx={{ fontWeight: 600, fontSize: '0.75rem' }} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Card>
            </Grid>

            {/* Department Distribution */}
            <Grid item xs={12} md={4}>
              <Card className="glass-card" sx={{ p: 3, height: '100%' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Department Metrics</Typography>
                <Box sx={{ height: 180, display: 'flex', justifyContent: 'center' }}>
                  <Doughnut data={deptData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', mt: 3, gap: 1 }}>
                  {deptData.labels.map((lbl, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: deptData.datasets[0].backgroundColor[idx] }} />
                      <Typography variant="caption" color="text.secondary">{lbl}</Typography>
                    </Box>
                  ))}
                </Box>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
