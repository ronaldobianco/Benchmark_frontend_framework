import React from 'react';
import { Box, Paper, Typography, Button, IconButton, Chip, Divider } from '@mui/material';
import { Psychology, ThumbUp, ThumbDown, HelpOutline, TrendingUp } from '@mui/icons-material';

interface EnerseeIntelligenceCardProps {
  title: string;
  description: string;
  confidence: string;
  dailyImpact: { value: number; unit: string };
  totalImpact: { value: number; unit: string };
  aboveBaseline: { value: number; unit?: string };
}

const EnerseeIntelligenceCard: React.FC<EnerseeIntelligenceCardProps> = ({
  title,
  description,
  confidence,
  dailyImpact,
  totalImpact,
  aboveBaseline,
}) => {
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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Psychology sx={{ color: '#7F56D9', fontSize: 20 }} />
          <Typography
            sx={{
              fontSize: '0.875rem',
              fontWeight: 500,
              lineHeight: '20px',
              color: '#522B89',
            }}
          >
            Enersee Intelligence
          </Typography>
          <Chip
            label="BETA"
            size="small"
            sx={{
              bgcolor: '#F9F6FE',
              color: '#6934BC',
              border: '1px solid #E4D9FB',
              height: 22,
              fontSize: '0.75rem',
              fontWeight: 600,
              borderRadius: 0.75,
              '& .MuiChip-label': { px: 0.75, py: 0.25 },
            }}
          />
        </Box>
        <Button
          variant="outlined"
          startIcon={<Psychology sx={{ fontSize: 20 }} />}
          sx={{
            textTransform: 'none',
            borderColor: '#9566E6',
            color: '#6934BC',
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: '20px',
            height: 32,
            px: 1,
            borderRadius: 1,
            background: 'linear-gradient(122.67deg, #F9F6FE 44.97%, #F0EAFD 100%)',
            '&:hover': {
              borderColor: '#9566E6',
              background: 'linear-gradient(122.67deg, #F9F6FE 44.97%, #F0EAFD 100%)',
            },
            '& .MuiButton-startIcon': {
              marginRight: 0.5,
            },
          }}
        >
          Ask Enersee
        </Button>
      </Box>

      {/* Content */}
      <Box sx={{ mb: 1 }}>
        <Typography
          sx={{
            fontSize: '1rem',
            fontWeight: 600,
            lineHeight: '24px',
            mb: 0.5,
            color: '#1E1827',
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontSize: '1rem',
            fontWeight: 400,
            lineHeight: '24px',
            color: '#474151',
            mb: 1,
          }}
        >
          {description}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography
            sx={{
              fontSize: '0.75rem',
              fontWeight: 400,
              lineHeight: '18px',
              color: '#777180',
              fontStyle: 'italic',
            }}
          >
            {confidence}
          </Typography>
          <Box sx={{ display: 'flex', gap: 0 }}>
            <IconButton size="small" sx={{ color: '#777180', p: 0.5 }}>
              <ThumbUp sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton size="small" sx={{ color: '#777180', p: 0.5 }}>
              <ThumbDown sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* Divider */}
      <Divider sx={{ my: 2 }} />

      {/* Impact Metrics */}
      <Box sx={{ display: 'flex', justifyContent: 'space-around', gap: 2.5 }}>
        {/* Daily Impact */}
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                lineHeight: '20px',
                color: '#595362',
              }}
            >
              Daily impact
            </Typography>
            <HelpOutline sx={{ fontSize: 16, color: '#98A2B3' }} />
          </Box>
          <Typography
            component="div"
            sx={{
              fontSize: '1.25rem',
              fontWeight: 600,
              lineHeight: '30px',
              color: '#D92D20',
            }}
          >
            +{dailyImpact.value.toLocaleString()} EUR
            <Typography
              component="span"
              sx={{
                fontSize: '0.875rem',
                fontWeight: 600,
                lineHeight: '20px',
                color: '#D92D20',
              }}
            >
              /{dailyImpact.unit}
            </Typography>
          </Typography>
        </Box>

        {/* Total Impact */}
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                lineHeight: '20px',
                color: '#595362',
              }}
            >
              Total impact
            </Typography>
            <HelpOutline sx={{ fontSize: 16, color: '#98A2B3' }} />
          </Box>
          <Typography
            component="div"
            sx={{
              fontSize: '1.25rem',
              fontWeight: 600,
              lineHeight: '30px',
              color: '#D92D20',
            }}
          >
            +{totalImpact.value.toLocaleString()} EUR
            <Typography
              component="span"
              sx={{
                fontSize: '0.875rem',
                fontWeight: 600,
                lineHeight: '20px',
                color: '#D92D20',
              }}
            >
              /{totalImpact.unit}
            </Typography>
          </Typography>
        </Box>

        {/* Above Baseline */}
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                lineHeight: '20px',
                color: '#595362',
              }}
            >
              Above baseline
            </Typography>
            <HelpOutline sx={{ fontSize: 16, color: '#98A2B3' }} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
            <TrendingUp sx={{ fontSize: 20, color: '#D92D20' }} />
            <Typography
              sx={{
                fontSize: '1.25rem',
                fontWeight: 600,
                lineHeight: '30px',
                color: '#D92D20',
              }}
            >
              +{aboveBaseline.value.toFixed(0)}%
            </Typography>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
};

export default EnerseeIntelligenceCard;

