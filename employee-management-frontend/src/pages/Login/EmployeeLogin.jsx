import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Box, Button, Card, CardContent, Container, TextField, Typography, InputAdornment, IconButton, MenuItem, Tabs, Tab } from '@mui/material';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft, FiUser, FiPhone, FiCompass, FiBriefcase, FiUserCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.jsx';

export default function EmployeeLogin() {
  const navigate = useNavigate();
  const { loginEmployee, registerEmployee, checkEmployeeExists } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  // Form hooks
  const { register: registerLogin, handleSubmit: handleLoginSubmit, formState: { errors: loginErrors } } = useForm();
  const { register: registerReg, handleSubmit: handleRegSubmit, formState: { errors: regErrors }, reset: resetReg } = useForm();

  const onLoginSubmit = (data) => {
    const existing = checkEmployeeExists(data.email);
    if (!existing) {
      toast.error('No employee profile found with this email. Please register first!');
      return;
    }
    if (existing.password !== data.password) {
      toast.error('Incorrect password. Please try again.');
      return;
    }

    loginEmployee(existing);
    toast.success(`Welcome back, ${existing.firstName || 'Employee'}!`);
    navigate('/employee/dashboard');
  };

  const onRegisterSubmit = (data) => {
    // Generate a secure payload
    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      department: data.department,
      designation: data.designation,
      gender: data.gender,
      password: data.password,
    };

    const res = registerEmployee(payload);
    if (res.success) {
      toast.success('Registration successful! You can now log in.');
      resetReg();
      setTabValue(0); // switch to login tab
    } else {
      toast.error(res.message);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', py: 6, position: 'relative' }}>
      <div className="animated-bg" />

      <Container maxWidth="sm">
        <Box sx={{ position: 'absolute', top: 20, left: 20 }}>
          <Button
            variant="text"
            color="inherit"
            onClick={() => navigate('/login')}
            startIcon={<FiArrowLeft />}
            sx={{ color: 'white', '&:hover': { backgroundColor: 'rgba(255,255,255,0.05)' } }}
          >
            Portal Selection
          </Button>
        </Box>

        <Card className="glass-card" sx={{ border: '1px solid rgba(255,255,255,0.12)', boxShadow: 'var(--shadow-glow)' }}>
          <CardContent sx={{ p: { xs: 4, sm: 5 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
              <Tabs
                value={tabValue}
                onChange={(e, nv) => setTabValue(nv)}
                textColor="primary"
                indicatorColor="primary"
                sx={{
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  width: '100%',
                  '& .MuiTab-root': { color: 'rgba(255,255,255,0.6)', fontWeight: 600, fontSize: '0.95rem' },
                  '& .Mui-selected': { color: 'var(--primary) !important' }
                }}
              >
                <Tab label="Employee Sign In" style={{ width: '50%' }} />
                <Tab label="Request Registration" style={{ width: '50%' }} />
              </Tabs>
            </Box>

            {tabValue === 0 ? (
              // Login form
              <form onSubmit={handleLoginSubmit(onLoginSubmit)}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, textAlign: 'center' }}>
                    Access your personal dashboard, payslips, leaves and performance rating panel.
                  </Typography>

                  <TextField
                    fullWidth
                    label="Work Email"
                    variant="outlined"
                    {...registerLogin('email', {
                      required: 'Email address is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    error={!!loginErrors.email}
                    helperText={loginErrors.email?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <FiMail style={{ color: 'rgba(255,255,255,0.5)' }} />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Access Password"
                    type={showPassword ? 'text' : 'password'}
                    variant="outlined"
                    {...registerLogin('password', { required: 'Password is required' })}
                    error={!!loginErrors.password}
                    helperText={loginErrors.password?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <FiLock style={{ color: 'rgba(255,255,255,0.5)' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            style={{ color: 'rgba(255,255,255,0.5)' }}
                          >
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    sx={{
                      py: 1.8,
                      fontSize: '1rem',
                      borderRadius: 3,
                      background: 'var(--gradient-primary)',
                      boxShadow: 'var(--shadow-glow)',
                    }}
                  >
                    Authenticate Portal
                  </Button>
                </Box>
              </form>
            ) : (
              // Registration form
              <form onSubmit={handleRegSubmit(onRegisterSubmit)}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, textAlign: 'center' }}>
                    Join the workforce directory today to gain platform access.
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                      fullWidth
                      label="First Name"
                      {...registerReg('firstName', { required: 'First name is required' })}
                      error={!!regErrors.firstName}
                      helperText={regErrors.firstName?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiUser style={{ color: 'rgba(255,255,255,0.5)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <TextField
                      fullWidth
                      label="Last Name"
                      {...registerReg('lastName', { required: 'Last name is required' })}
                      error={!!regErrors.lastName}
                      helperText={regErrors.lastName?.message}
                    />
                  </Box>

                  <TextField
                    fullWidth
                    label="Email Address"
                    {...registerReg('email', {
                      required: 'Email address is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    error={!!regErrors.email}
                    helperText={regErrors.email?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <FiMail style={{ color: 'rgba(255,255,255,0.5)' }} />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Phone Number"
                    {...registerReg('phone', { required: 'Phone is required' })}
                    error={!!regErrors.phone}
                    helperText={regErrors.phone?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <FiPhone style={{ color: 'rgba(255,255,255,0.5)' }} />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                      select
                      fullWidth
                      label="Department"
                      defaultValue="Engineering"
                      {...registerReg('department', { required: true })}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FiCompass style={{ color: 'rgba(255,255,255,0.5)' }} />
                          </InputAdornment>
                        ),
                      }}
                    >
                      <MenuItem value="Engineering">Engineering</MenuItem>
                      <MenuItem value="HR">Human Resources</MenuItem>
                      <MenuItem value="Finance">Finance</MenuItem>
                      <MenuItem value="Product">Product Management</MenuItem>
                      <MenuItem value="Sales">Sales & Marketing</MenuItem>
                    </TextField>

                    <TextField
                      select
                      fullWidth
                      label="Gender"
                      defaultValue="MALE"
                      {...registerReg('gender', { required: true })}
                    >
                      <MenuItem value="MALE">Male</MenuItem>
                      <MenuItem value="FEMALE">Female</MenuItem>
                      <MenuItem value="OTHER">Other</MenuItem>
                    </TextField>
                  </Box>

                  <TextField
                    fullWidth
                    label="Designation"
                    placeholder="e.g. Software Engineer"
                    {...registerReg('designation', { required: 'Designation is required' })}
                    error={!!regErrors.designation}
                    helperText={regErrors.designation?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <FiBriefcase style={{ color: 'rgba(255,255,255,0.5)' }} />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Access Password"
                    type="password"
                    {...registerReg('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters' } })}
                    error={!!regErrors.password}
                    helperText={regErrors.password?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <FiLock style={{ color: 'rgba(255,255,255,0.5)' }} />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    startIcon={<FiUserCheck />}
                    sx={{
                      py: 1.8,
                      fontSize: '1rem',
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #7C3AED 0%, #2563EB 100%)',
                      boxShadow: 'var(--shadow-glow-purple)',
                    }}
                  >
                    Register Account
                  </Button>
                </Box>
              </form>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
