import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Container, Grid, Typography, Card, CardContent, Avatar, Button, Divider, Tabs, Tab, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import { FiArrowLeft, FiUser, FiBriefcase, FiDollarSign, FiAward, FiCalendar, FiClock } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';

export default function EmployeeDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [emp, setEmp] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('ems_employees') || '[]');
    const match = saved.find(e => e.id === id);
    setEmp(match || null);
  }, [id]);

  if (!emp) {
    return (
      <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
        <Sidebar />
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Navbar title="Error" />
          <Container sx={{ py: 6, textAlign: 'center' }}>
            <Typography variant="h5" color="error" sx={{ mb: 2 }}>Employee profile not found!</Typography>
            <Button variant="contained" onClick={() => navigate('/admin/employees')}>Back to Directory</Button>
          </Container>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title={`Profile: ${emp.firstName} ${emp.lastName}`} />

        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Back Action */}
          <Button
            variant="text"
            color="inherit"
            startIcon={<FiArrowLeft />}
            onClick={() => navigate('/admin/employees')}
            sx={{ mb: 3, color: 'text.secondary', '&:hover': { color: 'white' } }}
          >
            Workforce Directory
          </Button>

          {/* Profile overview card */}
          <Card className="glass-card" sx={{ p: 4, mb: 4, background: 'var(--gradient-card)' }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item>
                <Avatar sx={{ bgcolor: 'var(--secondary)', width: 90, height: 90, fontSize: '2.5rem', fontWeight: 600 }}>
                  {emp.firstName[0]}
                </Avatar>
              </Grid>
              <Grid item xs={12} sm>
                <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', mb: 0.5 }}>
                  {emp.firstName} {emp.lastName}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {emp.designation} • {emp.department}
                </Typography>
              </Grid>
              <Grid item>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>EMPLOYEE ID</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{emp.id}</Typography>
                </Box>
              </Grid>
            </Grid>
          </Card>

          {/* Tabs */}
          <Box sx={{ borderBottom: '1px solid rgba(255,255,255,0.08)', mb: 4 }}>
            <Tabs
              value={activeTab}
              onChange={(e, nv) => setActiveTab(nv)}
              textColor="primary"
              indicatorColor="primary"
              sx={{ '& .MuiTab-root': { color: 'rgba(255,255,255,0.6)', fontWeight: 600 } }}
            >
              <Tab label="Personal & Contract" />
              <Tab label="Projects & Assignments" />
              <Tab label="Payroll History" />
              <Tab label="Appraisals" />
            </Tabs>
          </Box>

          {/* Tab contents */}
          {activeTab === 0 && (
            <Card className="glass-card" sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>General Profile Parameters</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Email Address</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>{emp.email}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Phone Number</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>{emp.phone}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Gender</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>{emp.gender}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Contract Joining Date</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>{emp.joinDate || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Highest Qualification</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>{emp.qualification || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Work Experience</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mt: 0.5 }}>{emp.experience ? `${emp.experience} Year(s)` : 'N/A'}</Typography>
                </Grid>
              </Grid>
            </Card>
          )}

          {activeTab === 1 && (
            <Card className="glass-card" sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Assigned Projects</Typography>
              <List>
                <ListItem sx={{ py: 2, px: 0, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <ListItemIcon><FiBriefcase size={22} color="var(--primary)" /></ListItemIcon>
                  <ListItemText
                    primary="Enterprise HR SaaS Platform"
                    secondary="Role: Lead Backend / Fullstack • Target: Sept 2026"
                    primaryTypographyProps={{ fontWeight: 600 }}
                  />
                </ListItem>
                <ListItem sx={{ py: 2, px: 0 }}>
                  <ListItemIcon><FiBriefcase size={22} color="var(--secondary)" /></ListItemIcon>
                  <ListItemText
                    primary="Next-Gen Payment Infrastructure"
                    secondary="Role: Core Developer • Target: Dec 2026"
                    primaryTypographyProps={{ fontWeight: 600 }}
                  />
                </ListItem>
              </List>
            </Card>
          )}

          {activeTab === 2 && (
            <Card className="glass-card" sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Payroll Contracts</Typography>
              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <Typography variant="caption" color="text.secondary">Gross Base Salary</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'white', mt: 1 }}>
                      ${emp.salary ? Number(emp.salary).toLocaleString() : '85,000'} / Yr
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <Typography variant="caption" color="text.secondary">Tax Calculations (Est.)</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'var(--danger)', mt: 1 }}>
                      -${emp.salary ? (Number(emp.salary) * 0.15).toLocaleString() : '12,750'}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)' }}>
                    <Typography variant="caption" color="text.secondary">Est. Net Take Home</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'var(--success)', mt: 1 }}>
                      ${emp.salary ? (Number(emp.salary) * 0.85).toLocaleString() : '72,250'}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Card>
          )}

          {activeTab === 3 && (
            <Card className="glass-card" sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Quarterly Reviews & Appraisal</Typography>
              <Box sx={{ p: 3, borderRadius: 3, bgcolor: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.12)', mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Quarter 2 Appraisal Review</Typography>
                  <Box sx={{ px: 1.5, py: 0.5, borderRadius: 2, bgcolor: 'var(--secondary)', color: 'white', fontWeight: 600, fontSize: '0.85rem' }}>
                    Rating: 4.8 / 5.0
                  </Box>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  "{emp.firstName} exhibits exceptional accountability and ownership of project outputs. Demonstrates outstanding expertise in Java microservices. Keep up the high standard of delivery!"
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
                  — Reviewed by HR Admin team
                </Typography>
              </Box>
            </Card>
          )}
        </Container>
      </Box>
    </Box>
  );
}
