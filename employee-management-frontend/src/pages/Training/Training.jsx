import React from 'react';
import { Box, Container, Typography, Card, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import { FiBookOpen } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';

export default function Training() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Training & Onboarding" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'var(--font-heading)', mb: 4 }}>
            Active Training Modules
          </Typography>

          <Card className="glass-card" sx={{ p: 3 }}>
            <List>
              <ListItem sx={{ py: 2, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <ListItemIcon><FiBookOpen size={24} color="var(--primary)" /></ListItemIcon>
                <ListItemText
                  primary="Advanced Spring Security Config & Auditing"
                  secondary="Target: All Engineering Members • Date: July 20"
                  primaryTypographyProps={{ fontWeight: 600 }}
                />
              </ListItem>
              <ListItem sx={{ py: 2, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <ListItemIcon><FiBookOpen size={24} color="var(--secondary)" /></ListItemIcon>
                <ListItemText
                  primary="React 19 & State Hooks Alignment"
                  secondary="Target: Frontend Engineers • Date: July 25"
                  primaryTypographyProps={{ fontWeight: 600 }}
                />
              </ListItem>
              <ListItem sx={{ py: 2 }}>
                <ListItemIcon><FiBookOpen size={24} color="var(--success)" /></ListItemIcon>
                <ListItemText
                  primary="Conflict Resolution & HR Communications"
                  secondary="Target: Leads & Managers • Date: Aug 02"
                  primaryTypographyProps={{ fontWeight: 600 }}
                />
              </ListItem>
            </List>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
