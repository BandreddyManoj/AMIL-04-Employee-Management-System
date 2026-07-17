import React, { useState } from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { FiPlus, FiGrid, FiCompass, FiAward, FiDollarSign } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';

export default function Department() {
  const [depts, setDepts] = useState([
    { name: 'Engineering', code: 'DEPT-ENG', manager: 'John Doe', budget: '$250,000', count: 45 },
    { name: 'Human Resources', code: 'DEPT-HR', manager: 'Jane Smith', budget: '$80,000', count: 15 },
    { name: 'Finance', code: 'DEPT-FIN', manager: 'Mike Johnson', budget: '$120,000', count: 10 },
    { name: 'Product Management', code: 'DEPT-PROD', manager: 'Sarah Jenkins', budget: '$180,000', count: 20 },
    { name: 'Sales & Marketing', code: 'DEPT-SALES', manager: 'Robert Lee', budget: '$150,000', count: 10 },
  ]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Departments Overview" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
              Departments
            </Typography>
            <Button variant="contained" color="primary" startIcon={<FiPlus />}>
              Create Department
            </Button>
          </Box>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={4}>
              <Card className="glass-card" sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary">Total Departments</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>{depts.length}</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card className="glass-card" sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary">Combined Budget</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: 'var(--success)' }}>$780,000</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card className="glass-card" sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary">Average Department Size</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: 'var(--primary)' }}>20 Employees</Typography>
              </Card>
            </Grid>
          </Grid>

          <Card className="glass-card">
            <TableContainer component={Paper} sx={{ background: 'transparent', boxShadow: 'none' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ '& th': { borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'text.secondary', fontWeight: 600 } }}>
                    <TableCell>Department Code</TableCell>
                    <TableCell>Department Name</TableCell>
                    <TableCell>Manager / Head</TableCell>
                    <TableCell>Yearly Budget</TableCell>
                    <TableCell>Active Employees</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {depts.map((dept, idx) => (
                    <TableRow key={idx} sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.05)', py: 2 } }}>
                      <TableCell sx={{ fontWeight: 600 }}>{dept.code}</TableCell>
                      <TableCell>{dept.name}</TableCell>
                      <TableCell>{dept.manager}</TableCell>
                      <TableCell sx={{ color: 'var(--success)', fontWeight: 600 }}>{dept.budget}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{dept.count} Members</TableCell>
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
