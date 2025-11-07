import React from 'react';
import { Box, IconButton, Avatar } from '@mui/material';
import {
  Home,
  ElectricBolt,
  BarChart,
  Settings as SettingsIcon,
  Description,
} from '@mui/icons-material';

const Sidebar: React.FC = () => {
  return (
    <Box
      sx={{
        width: 68,
        bgcolor: '#7F56D9',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 2.5,
        gap: 0,
        height: '100vh',
        position: 'sticky',
        top: 0,
      }}
    >
      {/* Logo/Avatar at top */}
      <Box sx={{ mb: 3, mt: 0.5 }}>
        <Avatar
          sx={{
            width: 40,
            height: 40,
            bgcolor: '#9E77ED',
            fontWeight: 600,
            fontSize: '1rem',
            color: 'white',
          }}
        >
          E
        </Avatar>
      </Box>

      {/* Navigation Icons */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        {/* Home - Active */}
        <IconButton
          sx={{
            color: 'white',
            width: 44,
            height: 44,
            borderRadius: 1.5,
            bgcolor: 'rgba(255, 255, 255, 0.16)',
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 0.24)',
            },
          }}
        >
          <Home sx={{ fontSize: 20 }} />
        </IconButton>

        {/* Electric Bolt - Inactive */}
        <IconButton
          sx={{
            color: 'rgba(255, 255, 255, 0.7)',
            width: 44,
            height: 44,
            borderRadius: 1.5,
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 0.08)',
              color: 'white',
            },
          }}
        >
          <ElectricBolt sx={{ fontSize: 20 }} />
        </IconButton>

        {/* Bar Chart - Inactive */}
        <IconButton
          sx={{
            color: 'rgba(255, 255, 255, 0.7)',
            width: 44,
            height: 44,
            borderRadius: 1.5,
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 0.08)',
              color: 'white',
            },
          }}
        >
          <BarChart sx={{ fontSize: 20 }} />
        </IconButton>

        {/* Description - Inactive */}
        <IconButton
          sx={{
            color: 'rgba(255, 255, 255, 0.7)',
            width: 44,
            height: 44,
            borderRadius: 1.5,
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 0.08)',
              color: 'white',
            },
          }}
        >
          <Description sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>

      {/* Spacer to push settings to bottom */}
      <Box sx={{ flex: 1 }} />

      {/* Settings at bottom */}
      <Box sx={{ mb: 1 }}>
        <IconButton
          sx={{
            color: 'rgba(255, 255, 255, 0.7)',
            width: 44,
            height: 44,
            borderRadius: 1.5,
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 0.08)',
              color: 'white',
            },
          }}
        >
          <SettingsIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Sidebar;

