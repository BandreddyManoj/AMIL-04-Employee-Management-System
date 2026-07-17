import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Container, Grid, Typography, Card, CardContent, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import { FiUsers, FiCalendar, FiDollarSign, FiCheckSquare, FiAward, FiSettings, FiArrowRight } from 'react-icons/fi';

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    { icon: <FiUsers size={32} />, title: "Employee Profiles", desc: "Manage detailed records, structures, and lifecycle details of all team members." },
    { icon: <FiCalendar size={32} />, title: "Attendance & Leaves", desc: "Track work hours, clock-in timings, leave requests, and calendars seamlessly." },
    { icon: <FiDollarSign size={32} />, title: "Smart Payroll", desc: "Calculate gross salary, bonuses, taxes, net pay, and generate PDF payslips." },
    { icon: <FiCheckSquare size={32} />, title: "Project Board", desc: "Assign projects, track tasks via interactive Kanban board layouts, and manage progress." },
    { icon: <FiAward size={32} />, title: "Performance & Goals", desc: "Conduct employee reviews, rating systems, and set clear organizational objectives." },
    { icon: <FiSettings size={32} />, title: "Advanced Analytics", desc: "Generate custom visual reports on payroll, attendance distribution, and growth trends." }
  ];

  const statistics = [
    { value: "99.8%", label: "System Uptime" },
    { value: "15k+", label: "Employees Managed" },
    { value: "4.9/5", label: "User Satisfaction" },
    { value: "40%", label: "HR Productivity Gain" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <Box sx={{ minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}>
      <div className="animated-bg" />

      {/* Floating Orbs for Premium Look */}
      <Box className="orb" sx={{ width: 400, height: 400, top: '10%', left: '5%', '--duration': '15s', background: 'radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 75%)' }} />
      <Box className="orb" sx={{ width: 500, height: 500, bottom: '20%', right: '5%', '--duration': '18s', '--delay': '-4s', background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 75%)' }} />

      {/* Header / Navbar */}
      <Container maxWidth="lg" sx={{ py: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 800, letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box component="span" sx={{ p: 1, borderRadius: 2, background: 'var(--gradient-primary)', display: 'inline-flex', justifyContent: 'center', alignItems: 'center' }}>
            <FiAward size={20} color="white" />
          </Box>
          EMS
        </Typography>
        <Button variant="outlined" color="primary" onClick={() => navigate('/login')} sx={{ borderRadius: 3, px: 3, borderColor: 'rgba(255, 255, 255, 0.15)', color: 'white', '&:hover': { borderColor: 'var(--primary)', background: 'rgba(37,99,235,0.1)' } }}>
          Launch Portal
        </Button>
      </Container>

      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 12 }, pb: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={7}>
            <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
              <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' }, lineHeight: 1.2, mb: 3 }}>
                Modern HR SaaS Platform <br />
                <span className="gradient-text">Everything in One Place</span>
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.1rem', mb: 5, maxWidth: 600 }}>
                Streamline employee onboarding, automated code generation, complex payroll structures, interactive Kanban project boards, tracking calendars, and smart analytics reporting within a modern glassmorphic dashboard interface.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button variant="contained" color="primary" size="large" onClick={() => navigate('/login')} sx={{ px: 4, py: 1.8, fontSize: '1rem', borderRadius: 4 }}>
                  Get Started <FiArrowRight style={{ marginLeft: 8 }} />
                </Button>
              </Box>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={5}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, delay: 0.2 }} style={{ display: 'flex', justifyContent: 'center' }}>
              <Box className="glass-card" sx={{ p: 4, width: '100%', maxWidth: 420, position: 'relative', border: '1px solid rgba(255,255,255,0.12)', boxShadow: 'var(--shadow-glow)' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Employee Overview</Typography>
                  <Box sx={{ px: 1.5, py: 0.5, borderRadius: 2, bgcolor: 'rgba(34,197,94,0.15)', color: 'var(--success)', fontSize: '0.8rem', fontWeight: 600 }}>Live Data</Box>
                </Box>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <Typography variant="caption" color="text.secondary">Total Hired</Typography>
                      <Typography variant="h5" sx={{ fontWeight: 700, mt: 0.5 }}>148</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <Typography variant="caption" color="text.secondary">Attendance</Typography>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'var(--success)', mt: 0.5 }}>96.5%</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.15)', display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: 'var(--primary)', width: 44, height: 44 }}>HR</Avatar>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Active HR Portal</Typography>
                        <Typography variant="caption" color="text.secondary">Authenticated with JWT Sec</Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Features Grid Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
            SaaS Powered HR Management
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            A modular approach containing comprehensive business workflows for enterprises.
          </Typography>
        </Box>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Grid container spacing={4}>
            {features.map((feat, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <motion.div variants={itemVariants}>
                  <Card className="glass-card" sx={{ height: '100%', transition: 'var(--transition)', '&:hover': { transform: 'translateY(-8px)', borderColor: 'rgba(37,99,235,0.3)', boxShadow: 'var(--shadow-glow)' } }}>
                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ p: 1.5, borderRadius: 3, display: 'inline-flex', background: 'var(--gradient-card)', color: 'var(--primary)', mb: 3 }}>
                        {feat.icon}
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                        {feat.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feat.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Statistics Section */}
      <Box sx={{ bgcolor: 'rgba(0,0,0,0.2)', py: 8, borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} sx={{ textAlign: 'center' }}>
            {statistics.map((stat, idx) => (
              <Grid item xs={6} md={3} key={idx}>
                <Typography variant="h3" sx={{ fontWeight: 800, color: 'white', mb: 1, fontFamily: 'var(--font-heading)' }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1.5, fontSize: '0.8rem' }}>
                  {stat.label}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.05)', py: 6, mt: 8, textAlign: 'center' }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} EMS Portal. Built with enterprise grading and React 19. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
