import React from 'react';
import { Box, Container, Grid, Typography, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip } from '@mui/material';
import { FiClock, FiCheck, FiX, FiCalendar } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';

export default function Attendance() {
  const records = [
    { date: '2026-07-14', code: 'EMP-000001', name: 'John Doe', checkin: '09:05 AM', checkout: '06:00 PM', status: 'PRESENT' },
    { date: '2026-07-14', code: 'EMP-000002', name: 'Jane Smith', checkin: '08:55 AM', checkout: '05:30 PM', status: 'PRESENT' },
    { date: '2026-07-14', code: 'EMP-000003', name: 'Mike Johnson', checkin: '09:30 AM', checkout: '06:15 PM', status: 'LATE' },
    { date: '2026-07-14', code: 'EMP-000004', name: 'Sarah Connor', checkin: '-', checkout: '-', status: 'ABSENT' },
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Attendance Records" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', mb: 4 }}>
            Today's Log
          </Typography>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={3}>
              <Card className="glass-card" sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <FiCheck size={28} color="var(--success)" />
                <Box>
                  <Typography variant="caption" color="text.secondary">Present</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>85 %</Typography>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Card className="glass-card" sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <FiX size={28} color="var(--danger)" />
                <Box>
                  <Typography variant="caption" color="text.secondary">Absent</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>8 %</Typography>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Card className="glass-card" sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <FiClock size={28} color="var(--warning)" />
                <Box>
                  <Typography variant="caption" color="text.secondary">Late Check-in</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>7 %</Typography>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Card className="glass-card" sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <FiCalendar size={28} color="var(--primary)" />
                <Box>
                  <Typography variant="caption" color="text.secondary">Total Active Logs</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>98 Active</Typography>
                </Box>
              </Card>
            </Grid>
          </Grid>

          <Card className="glass-card">
            <TableContainer component={Paper} sx={{ background: 'transparent', boxShadow: 'none' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ '& th': { borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'text.secondary', fontWeight: 600 } }}>
                    <TableCell>Date</TableCell>
                    <TableCell>Code</TableCell>
                    <TableCell>Employee Name</TableCell>
                    <TableCell>Clock-In</TableCell>
                    <TableCell>Clock-Out</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {records.map((rec, idx) => (
                    <TableRow key={idx} sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.05)', py: 2 } }}>
                      <TableCell>{rec.date}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{rec.code}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{rec.name}</TableCell>
                      <TableCell>{rec.checkin}</TableCell>
                      <TableCell>{rec.checkout}</TableCell>
                      <TableCell>
                        <Chip
                          label={rec.status}
                          color={rec.status === 'PRESENT' ? 'success' : rec.status === 'LATE' ? 'warning' : 'error'}
                          size="small"
                          sx={{ fontWeight: 600, fontSize: '0.75rem' }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
