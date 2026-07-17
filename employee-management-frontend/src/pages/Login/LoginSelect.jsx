import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Card, CardContent, Container, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { FiUsers, FiUserCheck, FiArrowLeft, FiAward } from 'react-icons/fi';

export default function LoginSelect() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <div className="animated-bg" />

      {/* Particle Dots */}
      <div className="particle" style={{ top: '20%', left: '15%', '--dur': '8s' }} />
      <div className="particle" style={{ top: '70%', left: '80%', '--dur': '10s', '--delay': '-2s' }} />
      <div className="particle" style={{ top: '40%', left: '75%', '--dur': '7s' }} />

      <Container maxWidth="xs">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Card className="glass-card" sx={{ border: '1px solid rgba(255,255,255,0.12)', boxShadow: 'var(--shadow-glow-purple)' }}>
            <CardContent sx={{ p: { xs: 4, sm: 5 }, textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <Box sx={{ p: 2, borderRadius: '50%', background: 'var(--gradient-primary)', boxShadow: 'var(--shadow-glow)', display: 'inline-flex' }}>
                  <FiAward size={36} color="white" />
                </Box>
              </Box>

              <Typography variant="h4" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 800, mb: 1, letterSpacing: 1 }}>
                EMS Portal
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 5 }}>
                Choose your access portal to log in
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={() => navigate('/login/admin')}
                  startIcon={<FiUserCheck size={20} />}
                  sx={{
                    py: 2,
                    fontSize: '1rem',
                    borderRadius: 3,
                    boxShadow: 'var(--shadow-glow)',
                    background: 'var(--gradient-primary)',
                  }}
                >
                  Login as Admin
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/login/employee')}
                  startIcon={<FiUsers size={20} />}
                  sx={{
                    py: 2,
                    fontSize: '1rem',
                    borderRadius: 3,
                    borderColor: 'rgba(255,255,255,0.15)',
                    color: 'white',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    '&:hover': {
                      borderColor: 'var(--primary)',
                      backgroundColor: 'rgba(37,99,235,0.1)',
                      boxShadow: 'var(--shadow-glow)',
                    }
                  }}
                >
                  Login as Employee
                </Button>
              </Box>

              <Button
                variant="text"
                color="inherit"
                onClick={() => navigate('/')}
                startIcon={<FiArrowLeft />}
                sx={{ mt: 5, color: 'text.secondary', textTransform: 'none', '&:hover': { color: 'white' } }}
              >
                Back to Home
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
}
