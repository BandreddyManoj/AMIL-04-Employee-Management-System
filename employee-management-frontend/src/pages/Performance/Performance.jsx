import React from 'react';
import { Box, Container, Typography, Card, Grid } from '@mui/material';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';

export default function Performance() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Performance & Goals" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', mb: 4 }}>
            Appraisals & Performance Ratings
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card className="glass-card" sx={{ p: 4 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>Average Company Rating</Typography>
                <Typography variant="h3" sx={{ fontWeight: 800, color: 'var(--primary)' }}>4.65 / 5.00</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Calculated from 148 reviews this quarter.</Typography>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card className="glass-card" sx={{ p: 4 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>Company Goals Alignment</Typography>
                <Typography variant="h3" sx={{ fontWeight: 800, color: 'var(--success)' }}>92 % Achieved</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Goals successfully resolved across all departments.</Typography>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
