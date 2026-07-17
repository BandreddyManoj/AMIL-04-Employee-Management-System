import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';

export default function DashboardCard({ title, value, icon, trend, trendColor }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass-card" sx={{ overflow: 'hidden', position: 'relative', border: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Subtle decorative background gradient blob */}
        <Box sx={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(37,99,235,0.12) 0%, rgba(124,58,237,0.12) 100%)',
          filter: 'blur(10px)',
          zIndex: 0
        }} />

        <CardContent sx={{ p: 3, position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: 0.5 }}>
              {title}
            </Typography>
            <Box sx={{
              p: 1.5,
              borderRadius: 2.5,
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {icon}
            </Box>
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, fontFamily: 'var(--font-heading)' }}>
            {value}
          </Typography>

          {trend && (
            <Typography variant="caption" sx={{
              color: trendColor || 'var(--success)',
              fontWeight: 600,
              bgcolor: trendColor ? 'rgba(239,68,68,0.1)' : 'rgba(34,197,94,0.1)',
              px: 1,
              py: 0.3,
              borderRadius: 1
            }}>
              {trend}
            </Typography>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
