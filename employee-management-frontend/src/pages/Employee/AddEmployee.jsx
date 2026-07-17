import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Box, Button, Card, CardContent, Container, TextField, Typography, MenuItem, Grid, InputAdornment } from '@mui/material';
import { FiArrowLeft, FiUser, FiMail, FiPhone, FiLock, FiBriefcase, FiDollarSign, FiAward, FiBook } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';
import toast from 'react-hot-toast';

export default function AddEmployee() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    const employees = JSON.parse(localStorage.getItem('ems_employees') || '[]');

    const newId = `EMP-${String(employees.length + 1).padStart(6, '0')}`;
    const newEmp = {
      ...data,
      id: newId,
      status: 'ACTIVE',
      joinDate: new Date().toISOString().split('T')[0],
      role: 'EMPLOYEE'
    };

    employees.push(newEmp);
    localStorage.setItem('ems_employees', JSON.stringify(employees));

    toast.success(`Successfully added employee: ${newEmp.firstName}!`);
    navigate('/admin/employees');
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Register New Workforce" />

        <Container maxWidth="md" sx={{ py: 4 }}>
          {/* Back btn */}
          <Button
            variant="text"
            color="inherit"
            startIcon={<FiArrowLeft />}
            onClick={() => navigate('/admin/employees')}
            sx={{ mb: 3, color: 'text.secondary', '&:hover': { color: 'white' } }}
          >
            Workforce Directory
          </Button>

          <Card className="glass-card" sx={{ p: { xs: 2, md: 4 } }}>
            <CardContent>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, fontFamily: 'var(--font-heading)' }}>
                Personal & Job Assignment
              </Typography>

              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="First Name"
                      {...register('firstName', { required: 'First name is required' })}
                      error={!!errors.firstName}
                      helperText={errors.firstName?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiUser style={{ color: 'rgba(255,255,255,0.4)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Last Name"
                      {...register('lastName', { required: 'Last name is required' })}
                      error={!!errors.lastName}
                      helperText={errors.lastName?.message}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email format'
                        }
                      })}
                      error={!!errors.email}
                      helperText={errors.email?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiMail style={{ color: 'rgba(255,255,255,0.4)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      {...register('phone', { required: 'Phone number is required' })}
                      error={!!errors.phone}
                      helperText={errors.phone?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiPhone style={{ color: 'rgba(255,255,255,0.4)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      fullWidth
                      label="Department"
                      defaultValue="Engineering"
                      {...register('department', { required: true })}
                    >
                      <MenuItem value="Engineering">Engineering</MenuItem>
                      <MenuItem value="HR">Human Resources</MenuItem>
                      <MenuItem value="Finance">Finance</MenuItem>
                      <MenuItem value="Product">Product Management</MenuItem>
                      <MenuItem value="Sales">Sales & Marketing</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      fullWidth
                      label="Gender"
                      defaultValue="MALE"
                      {...register('gender', { required: true })}
                    >
                      <MenuItem value="MALE">Male</MenuItem>
                      <MenuItem value="FEMALE">Female</MenuItem>
                      <MenuItem value="OTHER">Other</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Designation"
                      placeholder="e.g. Lead Analyst"
                      {...register('designation', { required: 'Designation is required' })}
                      error={!!errors.designation}
                      helperText={errors.designation?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiBriefcase style={{ color: 'rgba(255,255,255,0.4)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Salary (USD / Year)"
                      type="number"
                      placeholder="85000"
                      {...register('salary', { required: 'Salary is required' })}
                      error={!!errors.salary}
                      helperText={errors.salary?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiDollarSign style={{ color: 'rgba(255,255,255,0.4)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Experience Years"
                      type="number"
                      step="0.1"
                      placeholder="3.5"
                      {...register('experience', { required: 'Experience value is required' })}
                      error={!!errors.experience}
                      helperText={errors.experience?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiAward style={{ color: 'rgba(255,255,255,0.4)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Qualification"
                      placeholder="e.g. Master in CS"
                      {...register('qualification', { required: 'Qualification is required' })}
                      error={!!errors.qualification}
                      helperText={errors.qualification?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiBook style={{ color: 'rgba(255,255,255,0.4)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Portal Password"
                      type="password"
                      {...register('password', { required: 'Portal password is required', minLength: { value: 6, message: 'Must be at least 6 characters' } })}
                      error={!!errors.password}
                      helperText={errors.password?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiLock style={{ color: 'rgba(255,255,255,0.4)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sx={{ mt: 2 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      size="large"
                      fullWidth
                      sx={{
                        py: 2,
                        borderRadius: 3.5,
                        background: 'var(--gradient-primary)',
                        boxShadow: 'var(--shadow-glow)',
                      }}
                    >
                      Save Profile & Authorize Portal
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
