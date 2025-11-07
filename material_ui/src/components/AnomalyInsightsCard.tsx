import React, { useState } from 'react';
import { Box, Paper, Typography, Button, Chip } from '@mui/material';
import { HelpOutline } from '@mui/icons-material';

interface AnomalyInsightsCardProps {
  onViewChange?: (view: 'timeline' | 'heatmap') => void;
}

const AnomalyInsightsCard: React.FC<AnomalyInsightsCardProps> = ({ onViewChange }) => {
  const [activeView, setActiveView] = useState<'timeline' | 'heatmap'>('timeline');
  const [activeFilter, setActiveFilter] = useState<string>('measured');

  const filters = [
    { id: 'measured', label: 'Measured vs Expected' },
    { id: 'overconsumption', label: 'Overconsumption' },
    { id: 'cusum', label: 'Overconsumption (CuSUM)' },
  ];

  const handleViewChange = (view: 'timeline' | 'heatmap') => {
    setActiveView(view);
    onViewChange?.(view);
  };

  const legends = [
    { color: '#F04438', label: 'Selected anomaly' },
    { color: '#FDA29B', label: 'Anomaly period' },
    { color: '#E4D9FB', label: 'Other anomalies' },
    { color: '#59F1C4', label: 'Measured' },
    { color: '#1E1827', label: 'Expected consumption', isLine: true },
  ];

  return (
    <Paper
      sx={{
        p: 2.5,
        mb: 3,
        bgcolor: 'white',
        border: '1px solid #EAECF0',
        boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
        borderRadius: 2,
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 2 }}>
        <Typography
          sx={{
            fontSize: '1rem',
            fontWeight: 600,
            lineHeight: '24px',
            mb: 0.5,
            color: '#101828',
          }}
        >
          Anomaly Insights
        </Typography>
        <Typography
          sx={{
            fontSize: '0.875rem',
            fontWeight: 400,
            lineHeight: '20px',
            color: '#475467',
          }}
        >
          View energy patterns and other anomalies to identify unusual consumption
        </Typography>
      </Box>

      {/* Tabs */}
      <Box
        sx={{
          display: 'flex',
          gap: 0.5,
          mb: 2,
          bgcolor: '#F9FAFB',
          p: 0.5,
          borderRadius: 1.5,
        }}
      >
        <Button
          onClick={() => handleViewChange('timeline')}
          sx={{
            flex: 1,
            textTransform: 'none',
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: '20px',
            py: 1,
            borderRadius: 1,
            bgcolor: activeView === 'timeline' ? 'white' : 'transparent',
            color: activeView === 'timeline' ? '#7F56D9' : '#595362',
            boxShadow: activeView === 'timeline' ? '0px 1px 2px rgba(16, 24, 40, 0.05)' : 'none',
            '&:hover': {
              bgcolor: activeView === 'timeline' ? 'white' : '#F2F4F7',
            },
          }}
        >
          Timeline
        </Button>
        <Button
          onClick={() => handleViewChange('heatmap')}
          sx={{
            flex: 1,
            textTransform: 'none',
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: '20px',
            py: 1,
            borderRadius: 1,
            bgcolor: activeView === 'heatmap' ? 'white' : 'transparent',
            color: activeView === 'heatmap' ? '#7F56D9' : '#595362',
            boxShadow: activeView === 'heatmap' ? '0px 1px 2px rgba(16, 24, 40, 0.05)' : 'none',
            '&:hover': {
              bgcolor: activeView === 'heatmap' ? 'white' : '#F2F4F7',
            },
          }}
        >
          Heatmap
        </Button>
      </Box>

      {/* Filters */}
      <Box sx={{ display: 'flex', gap: 1, mb: 2.5, alignItems: 'center' }}>
        <Typography
          sx={{
            fontSize: '0.875rem',
            fontWeight: 500,
            lineHeight: '20px',
            color: '#595362',
            mr: 0.5,
          }}
        >
          View
        </Typography>
        {filters.map((filter) => (
          <Chip
            key={filter.id}
            label={filter.label}
            onClick={() => setActiveFilter(filter.id)}
            icon={<HelpOutline sx={{ fontSize: 14 }} />}
            sx={{
              bgcolor: activeFilter === filter.id ? 'white' : 'transparent',
              border: '1px solid #D0D5DD',
              fontSize: '0.875rem',
              fontWeight: 500,
              lineHeight: '20px',
              color: '#344054',
              height: 32,
              borderRadius: 1.5,
              '&:hover': {
                bgcolor: '#F9FAFB',
              },
              '& .MuiChip-icon': {
                ml: 0.5,
                mr: 0,
                color: '#98A2B3',
              },
              '& .MuiChip-label': {
                px: 1,
              },
            }}
          />
        ))}
      </Box>

      {/* Chart Area */}
      <Box
        sx={{
          height: 350,
          bgcolor: '#FAFAFA',
          borderRadius: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid #EAECF0',
          mb: 2,
          position: 'relative',
        }}
      >
        <Typography
          sx={{
            color: '#667085',
            fontSize: '0.875rem',
            textAlign: 'center',
          }}
        >
          Chart visualization ({activeView} - {activeFilter})
          <br />
          <Typography component="span" sx={{ fontSize: '0.75rem', color: '#98A2B3' }}>
            Placeholder for actual chart implementation
          </Typography>
        </Typography>
      </Box>

      {/* Legend */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'flex-end' }}>
        {legends.map((legend, index) => (
          <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {legend.isLine ? (
              <Box
                sx={{
                  width: 8,
                  height: 2,
                  bgcolor: legend.color,
                }}
              />
            ) : (
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: legend.color,
                  border: '0.5px solid rgba(0,0,0,0.1)',
                }}
              />
            )}
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 400,
                lineHeight: '18px',
                color: '#595362',
              }}
            >
              {legend.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default AnomalyInsightsCard;

