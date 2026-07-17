import React, { useState } from 'react';
import { Box, Container, Typography, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Chip } from '@mui/material';
import { FiCheck, FiX } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';
import toast from 'react-hot-toast';

export default function Leaves() {
  const [requests, setRequests] = useState([
    { id: 'LR-001', name: 'John Doe', type: 'Sick Leave', range: 'July 15 - July 17 (3 Days)', reason: 'Fever recovery', status: 'PENDING' },
    { id: 'LR-002', name: 'Jane Smith', type: 'Annual Leave', range: 'Aug 01 - Aug 05 (5 Days)', reason: 'Family vacation', status: 'PENDING' },
    { id: 'LR-003', name: 'Mike Johnson', type: 'Casual Leave', range: 'July 22 (1 Day)', reason: 'Personal work', status: 'APPROVED' },
  ]);

  const handleAction = (id, newStatus) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    toast.success(`Leave request ${newStatus.toLowerCase()} successfully!`);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Workforce Leave Actions" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', mb: 4 }}>
            Leave Applications
          </Typography>

          <Card className="glass-card">
            <TableContainer component={Paper} sx={{ background: 'transparent', boxShadow: 'none' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ '& th': { borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'text.secondary', fontWeight: 600 } }}>
                    <TableCell>ID</TableCell>
                    <TableCell>Employee Name</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Duration Range</TableCell>
                    <TableCell>Reason</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {requests.map((req, idx) => (
                    <TableRow key={idx} sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.05)', py: 2 } }}>
                      <TableCell sx={{ fontWeight: 600 }}>{req.id}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{req.name}</TableCell>
                      <TableCell>{req.type}</TableCell>
                      <TableCell>{req.range}</TableCell>
                      <TableCell>{req.reason}</TableCell>
                      <TableCell>
                        <Chip
                          label={req.status}
                          color={req.status === 'APPROVED' ? 'success' : req.status === 'REJECTED' ? 'error' : 'warning'}
                          size="small"
                          sx={{ fontWeight: 600, fontSize: '0.75rem' }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        {req.status === 'PENDING' ? (
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                            <Button
                              variant="contained"
                              color="success"
                              size="small"
                              startIcon={<FiCheck />}
                              onClick={() => handleAction(req.id, 'APPROVED')}
                              sx={{ borderRadius: 2, px: 2 }}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="outlined"
                              color="error"
                              size="small"
                              startIcon={<FiX />}
                              onClick={() => handleAction(req.id, 'REJECTED')}
                              sx={{ borderRadius: 2, px: 2 }}
                            >
                              Reject
                            </Button>
                          </Box>
                        ) : (
                          <Typography variant="caption" color="text.secondary">No Actions Needed</Typography>
                        )}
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
