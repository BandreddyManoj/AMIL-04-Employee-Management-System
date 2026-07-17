import React, { useState, useEffect } from 'react';
import { Box, Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar, Chip, IconButton, Button, TextField, InputAdornment, Typography, Card } from '@mui/material';
import { FiSearch, FiEye, FiTrash2, FiPlus, FiGrid } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function EmployeeList() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('ems_employees') || '[]');
    setEmployees(saved);
  }, []);

  const handleDelete = (id) => {
    const updated = employees.filter(emp => emp.id !== id);
    localStorage.setItem('ems_employees', JSON.stringify(updated));
    setEmployees(updated);
    toast.success('Employee profile removed successfully');
  };

  const filtered = employees.filter(emp => {
    const fullName = `${emp.firstName || ''} ${emp.lastName || ''}`.toLowerCase();
    return (
      fullName.includes(search.toLowerCase()) ||
      (emp.email && emp.email.toLowerCase().includes(search.toLowerCase())) ||
      (emp.department && emp.department.toLowerCase().includes(search.toLowerCase())) ||
      (emp.designation && emp.designation.toLowerCase().includes(search.toLowerCase())) ||
      (emp.id && emp.id.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Workforce Management" />

        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Header Controls */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
            <TextField
              placeholder="Search by name, ID, role or department..."
              variant="outlined"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{
                width: 320,
                '& .MuiOutlinedInput-root': {
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: 3,
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <FiSearch style={{ color: 'rgba(255,255,255,0.4)' }} />
                  </InputAdornment>
                ),
              }}
            />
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

          {/* Table Card */}
          <Card className="glass-card">
            <TableContainer component={Paper} sx={{ background: 'transparent', boxShadow: 'none' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ '& th': { borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'text.secondary', fontWeight: 600 } }}>
                    <TableCell>Employee Code</TableCell>
                    <TableCell>Profile Info</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Designation</TableCell>
                    <TableCell>Contact</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filtered.length > 0 ? (
                    filtered.map((emp, idx) => (
                      <TableRow key={idx} sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.05)', py: 2 } }}>
                        <TableCell sx={{ fontWeight: 600 }}>{emp.id}</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ bgcolor: 'var(--primary)', width: 38, height: 38, fontWeight: 600 }}>
                              {emp.firstName ? emp.firstName[0] : 'E'}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 700 }}>{emp.firstName} {emp.lastName}</Typography>
                              <Typography variant="caption" color="text.secondary">{emp.gender}</Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>{emp.department}</TableCell>
                        <TableCell>{emp.designation}</TableCell>
                        <TableCell>
                          <Typography variant="body2">{emp.email}</Typography>
                          <Typography variant="caption" color="text.secondary">{emp.phone}</Typography>
                        </TableCell>
                        <TableCell>
                          <Chip label={emp.status || 'ACTIVE'} color="success" size="small" sx={{ fontWeight: 600, fontSize: '0.75rem' }} />
                        </TableCell>
                        <TableCell align="right">
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                            <IconButton
                              onClick={() => navigate(`/admin/employees/${emp.id}`)}
                              sx={{ color: 'var(--primary)', '&:hover': { bgcolor: 'rgba(37,99,235,0.1)' } }}
                            >
                              <FiEye size={18} />
                            </IconButton>
                            <IconButton
                              onClick={() => handleDelete(emp.id)}
                              sx={{ color: 'var(--danger)', '&:hover': { bgcolor: 'rgba(239,68,68,0.1)' } }}
                            >
                              <FiTrash2 size={18} />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                        <Typography color="text.secondary">No matching workforce profiles found.</Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
