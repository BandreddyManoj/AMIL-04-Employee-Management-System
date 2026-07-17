import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Divider } from '@mui/material';
import { FiHome, FiUsers, FiCompass, FiCalendar, FiClock, FiDollarSign, FiAward, FiSettings, FiLogOut, FiBriefcase, FiBookOpen } from 'react-icons/fi';
import toast from 'react-hot-toast';

const DRAWER_WIDTH = 260;

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAdmin } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const adminMenu = [
    { text: 'Dashboard', icon: <FiHome />, path: '/admin/dashboard' },
    { text: 'Employees', icon: <FiUsers />, path: '/admin/employees' },
    { text: 'Departments', icon: <FiCompass />, path: '/admin/departments' },
    { text: 'Attendance', icon: <FiClock />, path: '/admin/attendance' },
    { text: 'Leaves', icon: <FiCalendar />, path: '/admin/leaves' },
    { text: 'Payroll', icon: <FiDollarSign />, path: '/admin/payroll' },
    { text: 'Projects', icon: <FiBriefcase />, path: '/admin/projects' },
    { text: 'Training', icon: <FiBookOpen />, path: '/admin/training' },
    { text: 'Performance', icon: <FiAward />, path: '/admin/performance' },
  ];

  const employeeMenu = [
    { text: 'Dashboard', icon: <FiHome />, path: '/employee/dashboard' },
  ];

  const menuItems = isAdmin() ? adminMenu : employeeMenu;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          background: 'rgba(15, 23, 42, 0.95)',
          backdropFilter: 'blur(15px)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        },
      }}
    >
      <Box>
        {/* Brand */}
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ p: 1, borderRadius: 2.5, background: 'var(--gradient-primary)', display: 'flex' }}>
            <FiAward size={22} color="white" />
          </Box>
          <Typography variant="h5" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'white', letterSpacing: 0.5 }}>
            EMS Portal
          </Typography>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 2 }} />

        {/* Navigation list */}
        <List sx={{ px: 2 }}>
          {menuItems.map((item, idx) => {
            const isActive = location.pathname === item.path;
            return (
              <ListItemButton
                key={idx}
                onClick={() => navigate(item.path)}
                sx={{
                  mb: 1,
                  borderRadius: 2.5,
                  py: 1.5,
                  px: 2.5,
                  color: isActive ? 'white' : 'rgba(255,255,255,0.6)',
                  background: isActive ? 'var(--gradient-primary)' : 'transparent',
                  boxShadow: isActive ? 'var(--shadow-glow)' : 'none',
                  '&:hover': {
                    background: isActive ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.03)',
                    color: 'white',
                    '& .MuiListItemIcon-root': { color: 'white' }
                  },
                  transition: 'var(--transition-fast)'
                }}
              >
                <ListItemIcon sx={{ color: isActive ? 'white' : 'rgba(255,255,255,0.6)', minWidth: 40, fontSize: '1.2rem' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.92rem'
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      {/* Footer / Logout action */}
      <Box sx={{ p: 2 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2.5,
            py: 1.5,
            px: 2.5,
            color: 'var(--danger)',
            '&:hover': {
              background: 'rgba(239,68,68,0.1)',
              color: 'var(--danger)',
            },
            transition: 'var(--transition-fast)'
          }}
        >
          <ListItemIcon sx={{ color: 'var(--danger)', minWidth: 40, fontSize: '1.2rem' }}>
            <FiLogOut />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: '0.92rem'
            }}
          />
        </ListItemButton>
      </Box>
    </Drawer>
  );
}
