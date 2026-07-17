import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Box, Button, Card, CardContent, Container, TextField, Typography, InputAdornment, IconButton, FormControlLabel, Checkbox } from '@mui/material';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft, FiAlertTriangle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { loginAdmin } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: 'admin@gmail.com',
      password: 'admin'
    }
  });

  const onSubmit = (data) => {
    const res = loginAdmin(data.email, data.password);
    if (res.success) {
      toast.success('Successfully logged in as Admin!');
      navigate('/admin/dashboard');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <div className="animated-bg" />

      <Container maxWidth="xs">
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
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography variant="h4" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 800, mb: 1 }}>
                Admin Portal
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Provide secure administrative credentials
              </Typography>
            </Box>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                  fullWidth
                  label="Email Address"
                  variant="outlined"
                  {...register('email', {
                    required: 'Email address is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address format'
                    }
                  })}
                  error={!!errors.email}
                  helperText={errors.email?.message}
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
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  variant="outlined"
                  {...register('password', {
                    required: 'Password is required'
                  })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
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

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        color="primary"
                        sx={{ color: 'rgba(255,255,255,0.3)' }}
                      />
                    }
                    label={<Typography variant="body2" color="text.secondary">Remember me</Typography>}
                  />
                  <Typography variant="body2" sx={{ color: 'var(--primary)', cursor: 'pointer', hover: { textDecoration: 'underline' } }} onClick={() => toast('Please contact master DB admin support to reset.')}>
                    Forgot Password?
                  </Typography>
                </Box>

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
                  Verify & Sign In
                </Button>

                {/* Helper notice */}
                <Box sx={{ p: 2, borderRadius: 2, background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)', display: 'flex', gap: 1.5, alignItems: 'center', mt: 1 }}>
                  <FiAlertTriangle color="var(--warning)" size={20} style={{ flexShrink: 0 }} />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.3 }}>
                    Default demo credentials loaded: <br />
                    <strong>admin@gmail.com</strong> / <strong>admin</strong>
                  </Typography>
                </Box>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
