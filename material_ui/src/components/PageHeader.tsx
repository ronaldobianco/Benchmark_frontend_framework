import React from 'react';
import { Box, Typography, Chip, IconButton, Button } from '@mui/material';
import {
  NavigateNext,
  NavigateBefore,
  ElectricBolt,
  Info,
  LocationOn,
  KeyboardArrowDown,
} from '@mui/icons-material';

interface Badge {
  icon: 'electricity' | 'meter' | 'location';
  label: string;
}

interface PageHeaderProps {
  label: string;
  title: string;
  badges: Badge[];
  currentDate: string;
  onPrevious?: () => void;
  onNext?: () => void;
  onViewAll?: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  label,
  title,
  badges,
  currentDate,
  onPrevious,
  onNext,
  onViewAll,
}) => {
  const getBadgeIcon = (iconType: string): React.ReactElement => {
    switch (iconType) {
      case 'electricity':
        return <ElectricBolt sx={{ fontSize: 20, color: '#A8A4AE' }} />;
      case 'meter':
        return <Info sx={{ fontSize: 20, color: '#A8A4AE' }} />;
      case 'location':
        return <LocationOn sx={{ fontSize: 20, color: '#A8A4AE' }} />;
      default:
        return <Info sx={{ fontSize: 20, color: '#A8A4AE' }} />;
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
      {/* Left Side - Title and Badges */}
      <Box sx={{ position: 'relative' }}>
        <Typography
          variant="caption"
          sx={{
            color: '#777180',
            fontWeight: 400,
            display: 'block',
            mb: 0.5,
            fontSize: '0.75rem',
            lineHeight: '18px',
          }}
        >
          {label}
        </Typography>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            mb: 1,
            color: '#1e1827',
            fontSize: '1.25rem',
            lineHeight: '30px',
          }}
        >
          {title}
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          {badges.map((badge, index) => (
            <Chip
              key={index}
              icon={getBadgeIcon(badge.icon)}
              label={badge.label}
              sx={{
                bgcolor: 'transparent',
                border: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#474151',
                height: 'auto',
                borderRadius: 0,
                px: 0,
                '& .MuiChip-icon': {
                  ml: 0,
                  mr: 0.5,
                  fontSize: 20,
                },
                '& .MuiChip-label': {
                  px: 0,
                  pl: 0,
                  lineHeight: '20px',
                },
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Right Side - Navigation */}
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', pt: 0 }}>
        <IconButton
          size="small"
          onClick={onPrevious}
          sx={{
            bgcolor: 'white',
            border: '1px solid #D7D5DA',
            borderRadius: 1,
            width: 36,
            height: 36,
            color: '#474151',
            boxShadow: 'inset 0px 0px 0px 1px rgba(13,10,18,0.18), inset 0px -2px 0px 0px rgba(13,10,18,0.05)',
            '&:hover': {
              bgcolor: '#F9FAFB',
              borderColor: '#D7D5DA',
            },
          }}
        >
          <NavigateBefore sx={{ fontSize: 20 }} />
        </IconButton>
        <Button
          variant="outlined"
          endIcon={<KeyboardArrowDown sx={{ fontSize: 20 }} />}
          sx={{
            textTransform: 'none',
            bgcolor: 'white',
            borderColor: '#D7D5DA',
            color: '#474151',
            fontSize: '0.875rem',
            fontWeight: 600,
            height: 36,
            px: 1.5,
            borderRadius: 1,
            boxShadow: 'inset 0px 0px 0px 1px rgba(13,10,18,0.18), inset 0px -2px 0px 0px rgba(13,10,18,0.05)',
            '&:hover': {
              bgcolor: '#F9FAFB',
              borderColor: '#D7D5DA',
            },
            '& .MuiButton-endIcon': {
              ml: 0.5,
            },
          }}
        >
          {currentDate}
        </Button>
        <IconButton
          size="small"
          onClick={onNext}
          sx={{
            bgcolor: 'white',
            border: '1px solid #D7D5DA',
            borderRadius: 1,
            width: 36,
            height: 36,
            color: '#474151',
            boxShadow: 'inset 0px 0px 0px 1px rgba(13,10,18,0.18), inset 0px -2px 0px 0px rgba(13,10,18,0.05)',
            '&:hover': {
              bgcolor: '#F9FAFB',
              borderColor: '#D7D5DA',
            },
          }}
        >
          <NavigateNext sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default PageHeader;

