import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

export default function Loader() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'var(--gradient-hero)',
        color: 'white',
      }}
    >
      <CircularProgress size={60} thickness={4} sx={{ color: 'var(--primary)', mb: 2 }} />
      <Typography variant="h6" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 500, letterSpacing: 1 }}>
        EMS LOADING...
      </Typography>
    </Box>
  );
}
