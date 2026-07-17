import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent } from '@mui/material';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';

export default function Projects() {
  const todo = [
    { title: 'Appraisal review workflow config', desc: 'Setup rules for manager appraisal submissions.' },
  ];
  const inprogress = [
    { title: 'React 19 integration update', desc: 'Verify package compatibility and bundle sizes.' },
    { title: 'MySQL audit logging structure', desc: 'Add auditing triggers to entity definitions.' },
  ];
  const completed = [
    { title: 'JWT Authentication secure filter', desc: 'Verify token header parsing and user validations.' },
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Project Boards" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', mb: 4 }}>
            Kanban Boards
          </Typography>

          <Grid container spacing={3}>
            {/* To Do */}
            <Grid item xs={12} md={4}>
              <Card className="glass-card" sx={{ p: 2, background: 'rgba(255,255,255,0.02)' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>TO DO</Typography>
                {todo.map((item, idx) => (
                  <Card key={idx} sx={{ p: 2, mb: 2, bgcolor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>{item.title}</Typography>
                    <Typography variant="caption" color="text.secondary">{item.desc}</Typography>
                  </Card>
                ))}
              </Card>
            </Grid>

            {/* In Progress */}
            <Grid item xs={12} md={4}>
              <Card className="glass-card" sx={{ p: 2, background: 'rgba(255,255,255,0.02)' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: 'var(--primary)' }}>IN PROGRESS</Typography>
                {inprogress.map((item, idx) => (
                  <Card key={idx} sx={{ p: 2, mb: 2, bgcolor: 'rgba(37,99,235,0.05)', border: '1px solid rgba(37,99,235,0.15)' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>{item.title}</Typography>
                    <Typography variant="caption" color="text.secondary">{item.desc}</Typography>
                  </Card>
                ))}
              </Card>
            </Grid>

            {/* Completed */}
            <Grid item xs={12} md={4}>
              <Card className="glass-card" sx={{ p: 2, background: 'rgba(255,255,255,0.02)' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: 'var(--success)' }}>COMPLETED</Typography>
                {completed.map((item, idx) => (
                  <Card key={idx} sx={{ p: 2, mb: 2, bgcolor: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, textDecoration: 'line-through' }}>{item.title}</Typography>
                    <Typography variant="caption" color="text.secondary">{item.desc}</Typography>
                  </Card>
                ))}
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
