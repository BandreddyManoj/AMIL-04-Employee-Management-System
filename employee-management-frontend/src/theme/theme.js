import { createTheme } from '@mui/material/styles';

const commonTypography = {
  fontFamily: "'Inter', 'Poppins', sans-serif",
  h1: { fontFamily: "'Poppins', sans-serif", fontWeight: 800 },
  h2: { fontFamily: "'Poppins', sans-serif", fontWeight: 700 },
  h3: { fontFamily: "'Poppins', sans-serif", fontWeight: 700 },
  h4: { fontFamily: "'Poppins', sans-serif", fontWeight: 600 },
  h5: { fontFamily: "'Poppins', sans-serif", fontWeight: 600 },
  h6: { fontFamily: "'Poppins', sans-serif", fontWeight: 600 },
  button: { fontFamily: "'Inter', sans-serif", fontWeight: 600, textTransform: 'none' },
};

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#2563EB', light: '#3B82F6', dark: '#1D4ED8', contrastText: '#fff' },
    secondary: { main: '#7C3AED', light: '#8B5CF6', dark: '#6D28D9', contrastText: '#fff' },
    success: { main: '#22C55E' },
    error: { main: '#EF4444' },
    warning: { main: '#F59E0B' },
    info: { main: '#06B6D4' },
    background: { default: '#0F172A', paper: '#1E293B' },
    text: { primary: '#F1F5F9', secondary: '#94A3B8' },
    divider: 'rgba(255,255,255,0.08)',
  },
  typography: commonTypography,
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 24px',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 4px 20px rgba(37,99,235,0.4)' },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
          '&:hover': { background: 'linear-gradient(135deg, #1D4ED8 0%, #6D28D9 100%)' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            '& fieldset': { borderColor: 'rgba(255,255,255,0.12)' },
            '&:hover fieldset': { borderColor: 'rgba(37,99,235,0.5)' },
            '&.Mui-focused fieldset': { borderColor: '#2563EB' },
          },
          '& .MuiInputLabel-root': { color: '#94A3B8' },
          '& .MuiInputLabel-root.Mui-focused': { color: '#2563EB' },
          '& input': { color: '#F1F5F9' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          background: '#1E293B',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: '#0F172A',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: '#1E293B',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 20,
        },
      },
    },
  },
});

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2563EB', light: '#3B82F6', dark: '#1D4ED8' },
    secondary: { main: '#7C3AED', light: '#8B5CF6', dark: '#6D28D9' },
    success: { main: '#22C55E' },
    error: { main: '#EF4444' },
    warning: { main: '#F59E0B' },
    background: { default: '#F8FAFC', paper: '#FFFFFF' },
    text: { primary: '#1E293B', secondary: '#64748B' },
  },
  typography: commonTypography,
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, padding: '10px 24px', fontWeight: 600, boxShadow: 'none' },
        containedPrimary: {
          background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
          '&:hover': { background: 'linear-gradient(135deg, #1D4ED8 0%, #6D28D9 100%)' },
        },
      },
    },
  },
});
