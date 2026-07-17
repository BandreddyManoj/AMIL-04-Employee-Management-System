import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { AppBar, Toolbar, IconButton, Typography, InputBase, Badge, Box, Avatar, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { FiSearch, FiBell, FiLogOut, FiSun, FiMoon, FiUser } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Navbar({ title }) {
  const { user, logout } = useAuth();
  const { mode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const [bellAnchorEl, setBellAnchorEl] = useState(null);

  const handleProfileClick = (event) => setAnchorEl(event.currentTarget);
  const handleProfileClose = () => setAnchorEl(null);

  const handleBellClick = (event) => setBellAnchorEl(event.currentTarget);
  const handleBellClose = () => setBellAnchorEl(null);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <AppBar position="sticky" sx={{ background: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)', boxShadow: 'none', zIndex: 1100 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Title */}
        <Typography variant="h6" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 700, letterSpacing: 0.5, color: 'white' }}>
          {title || "Dashboard"}
        </Typography>

        {/* Action Panel */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Theme Toggle */}
          <IconButton onClick={toggleTheme} sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.05)' } }}>
            {mode === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </IconButton>

          {/* Notifications */}
          <IconButton onClick={handleBellClick} sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.05)' } }}>
            <Badge badgeContent={3} color="primary">
              <FiBell size={20} />
            </Badge>
          </IconButton>

          {/* User Profile */}
          <Box
            onClick={handleProfileClick}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              cursor: 'pointer',
              p: 0.5,
              pr: 1.5,
              borderRadius: 3,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.05)' },
              transition: 'var(--transition-fast)'
            }}
          >
            <Avatar sx={{ bgcolor: 'var(--primary)', width: 36, height: 36, fontSize: '0.9rem', fontWeight: 600 }}>
              {getInitials(user?.name || user?.firstName)}
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'white' }}>
                {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', display: 'block', mt: -0.2 }}>
                {user?.role}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Profile Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleProfileClose}
          PaperProps={{
            sx: {
              mt: 1.5,
              background: '#1E293B',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: 'var(--shadow-lg)',
              '& .MuiMenuItem-root': { py: 1.5, px: 2.5, color: '#F1F5F9' }
            }
          }}
        >
          <MenuItem onClick={() => { handleProfileClose(); toast.success('Profile panel coming soon!'); }}>
            <ListItemIcon><FiUser size={18} style={{ color: 'rgba(255,255,255,0.6)' }} /></ListItemIcon>
            <ListItemText primary="My Profile" />
          </MenuItem>
          <MenuItem onClick={handleLogout} sx={{ color: 'var(--danger) !important' }}>
            <ListItemIcon><FiLogOut size={18} style={{ color: 'var(--danger)' }} /></ListItemIcon>
            <ListItemText primary="Logout" />
          </MenuItem>
        </Menu>

        {/* Notification Menu */}
        <Menu
          anchorEl={bellAnchorEl}
          open={Boolean(bellAnchorEl)}
          onClose={handleBellClose}
          PaperProps={{
            sx: {
              mt: 1.5,
              width: 320,
              background: '#1E293B',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: 'var(--shadow-lg)',
              '& .MuiMenuItem-root': { py: 1.5, px: 2, borderBottom: '1px solid rgba(255,255,255,0.04)', color: '#F1F5F9' }
            }
          }}
        >
          <MenuItem onClick={handleBellClose}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Welcome to EMS SaaS</Typography>
              <Typography variant="caption" color="text.secondary">Secure JWT Auth and dynamic profile modules verified.</Typography>
            </Box>
          </MenuItem>
          <MenuItem onClick={handleBellClose}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>New Leave Request</Typography>
              <Typography variant="caption" color="text.secondary">Jane Doe requested leave for 3 days.</Typography>
            </Box>
          </MenuItem>
          <MenuItem onClick={handleBellClose}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Payroll System Active</Typography>
              <Typography variant="caption" color="text.secondary">Payslip generation engine active for all teams.</Typography>
            </Box>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
