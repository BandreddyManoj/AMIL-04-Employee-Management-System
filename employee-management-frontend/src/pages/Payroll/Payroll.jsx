import React from 'react';
import { Box, Container, Grid, Typography, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from '@mui/material';
import { FiDownload } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';
import toast from 'react-hot-toast';

export default function Payroll() {
  const payslips = [
    { code: 'EMP-000001', name: 'John Doe', designation: 'Senior Developer', salary: '$110,000', bonus: '$5,000', tax: '$16,500', net: '$98,500' },
    { code: 'EMP-000002', name: 'Jane Smith', designation: 'HR Lead', salary: '$95,000', bonus: '$3,000', tax: '$14,250', net: '$83,750' },
    { code: 'EMP-000003', name: 'Mike Johnson', designation: 'Accountant', salary: '$85,000', bonus: '$2,500', tax: '$12,750', net: '$74,750' },
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Payroll Calculations" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', mb: 4 }}>
            Payroll Run Summary
          </Typography>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={4}>
              <Card className="glass-card" sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary">Gross Base</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>$290,000</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card className="glass-card" sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary">Estimated Taxes</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: 'var(--danger)' }}>$43,500</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card className="glass-card" sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary">Net Distributed</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: 'var(--success)' }}>$257,000</Typography>
              </Card>
            </Grid>
          </Grid>

          <Card className="glass-card">
            <TableContainer component={Paper} sx={{ background: 'transparent', boxShadow: 'none' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ '& th': { borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'text.secondary', fontWeight: 600 } }}>
                    <TableCell>Code</TableCell>
                    <TableCell>Employee Name</TableCell>
                    <TableCell>Designation</TableCell>
                    <TableCell>Base Salary</TableCell>
                    <TableCell>Bonus</TableCell>
                    <TableCell>Tax (Est.)</TableCell>
                    <TableCell>Net Pay</TableCell>
                    <TableCell align="right">Payslip</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {payslips.map((pay, idx) => (
                    <TableRow key={idx} sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.05)', py: 2 } }}>
                      <TableCell sx={{ fontWeight: 600 }}>{pay.code}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{pay.name}</TableCell>
                      <TableCell>{pay.designation}</TableCell>
                      <TableCell>{pay.salary}</TableCell>
                      <TableCell sx={{ color: 'var(--success)' }}>{pay.bonus}</TableCell>
                      <TableCell sx={{ color: 'var(--danger)' }}>-{pay.tax}</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>{pay.net}</TableCell>
                      <TableCell align="right">
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<FiDownload />}
                          onClick={() => toast.success(`Downloaded payslip for ${pay.name}`)}
                          sx={{ borderRadius: 2 }}
                        >
                          PDF
                        </Button>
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
