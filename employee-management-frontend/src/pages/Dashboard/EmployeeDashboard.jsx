import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, Avatar, Divider, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import { FiClock, FiCalendar, FiDollarSign, FiAward, FiBookOpen, FiActivity } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';
import DashboardCard from '../../components/DashboardCard/DashboardCard.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { Line } from 'react-chartjs-2';

export default function EmployeeDashboard() {
  const { user } = useAuth();

  // Personal performance trends
  const performanceData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        fill: true,
        label: 'Performance Rating',
        data: [4.2, 4.5, 4.4, 4.8],
        borderColor: '#7C3AED',
        backgroundColor: 'rgba(124, 88, 237, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { min: 0, max: 5, grid: { color: 'rgba(255,255,255,0.05)' } },
    },
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="My WorkSpace" />

        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Welcome header */}
          <Card className="glass-card" sx={{ p: 4, mb: 4, background: 'var(--gradient-card)' }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item>
                <Avatar sx={{ bgcolor: 'var(--primary)', width: 80, height: 80, fontSize: '2rem', fontWeight: 600 }}>
                  {user?.firstName ? user.firstName[0] : 'E'}
                </Avatar>
              </Grid>
              <Grid item xs={12} sm>
                <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', mb: 0.5 }}>
                  Welcome back, {user?.firstName || 'Employee'}!
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {user?.designation} • {user?.department}
                </Typography>
              </Grid>
              <Grid item>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>EMPLOYEE CODE</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{user?.id || 'EMP-000000'}</Typography>
                </Box>
              </Grid>
            </Grid>
          </Card>

          {/* Quick Metrics */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <DashboardCard
                title="My Attendance"
                value="98%"
                icon={<FiClock size={22} />}
                trend="On Time: 100%"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <DashboardCard
                title="Leaves Balance"
                value="14 Days"
                icon={<FiCalendar size={22} />}
                trend="12 Days Approved"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <DashboardCard
                title="Next Paydate"
                value="July 31"
                icon={<FiDollarSign size={22} />}
                trend="Payslip Draft Ready"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <DashboardCard
                title="Active Projects"
                value="3 Assigned"
                icon={<FiActivity size={22} />}
                trend="All tasks up-to-date"
              />
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            {/* Chart Area */}
            <Grid item xs={12} md={7}>
              <Card className="glass-card" sx={{ p: 3, height: '100%' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Performance Trends</Typography>
                <Box sx={{ height: 260 }}>
                  <Line data={performanceData} options={chartOptions} />
                </Box>
              </Card>
            </Grid>

            {/* Upcoming Schedules & Trainings */}
            <Grid item xs={12} md={5}>
              <Card className="glass-card" sx={{ p: 3, height: '100%' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Upcoming Trainings & Seminars</Typography>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 2 }} />

                <List>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon><FiBookOpen size={20} color="var(--primary)" /></ListItemIcon>
                    <ListItemText
                      primary="Spring Security Advanced Configuration"
                      secondary="July 20 • 10:00 AM - 12:00 PM"
                      primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }}
                    />
                  </ListItem>

                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon><FiBookOpen size={20} color="var(--secondary)" /></ListItemIcon>
                    <ListItemText
                      primary="React 19 & Concurrent Features"
                      secondary="July 25 • 02:00 PM - 04:00 PM"
                      primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }}
                    />
                  </ListItem>

                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon><FiAward size={20} color="var(--success)" /></ListItemIcon>
                    <ListItemText
                      primary="Quarterly Appraisal Alignment"
                      secondary="August 02 • All Day"
                      primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }}
                    />
                  </ListItem>
                </List>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
