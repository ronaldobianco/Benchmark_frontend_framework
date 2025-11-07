import React, { useState } from 'react';
import { Box, Paper, Typography, Button, Checkbox, FormControlLabel } from '@mui/material';
import { Check, Close, VerifiedUser } from '@mui/icons-material';

interface ValidateAnomalyCardProps {
  onMarkValidated?: () => void;
  onCloseAnomaly?: () => void;
}

const ValidateAnomalyCard: React.FC<ValidateAnomalyCardProps> = ({
  onMarkValidated,
  onCloseAnomaly,
}) => {
  const [assignChecked, setAssignChecked] = useState(false);

  return (
    <Paper
      sx={{
        p: 2.5,
        mb: 3,
        bgcolor: 'white',
        border: '1px solid #EAECF0',
        boxShadow: '0px 4px 6px -1px rgba(13, 10, 18, 0.1), 0px 2px 4px -2px rgba(13, 10, 18, 0.06)',
        borderRadius: 2,
      }}
    >
      <Box sx={{ display: 'flex', gap: 2, mb: 2.5 }}>
        {/* Featured Icon */}
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            bgcolor: '#F9F6FE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <VerifiedUser sx={{ fontSize: 24, color: '#7F56D9' }} />
        </Box>

        {/* Content */}
        <Box sx={{ flex: 1 }}>
          {/* Header */}
          <Box sx={{ height: 48, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 500,
                lineHeight: '18px',
                color: '#522B89',
              }}
            >
              Recommended next step
            </Typography>
            <Typography
              sx={{
                fontSize: '1rem',
                fontWeight: 600,
                lineHeight: '24px',
                color: '#1E1827',
              }}
            >
              Validate anomaly
            </Typography>
          </Box>

          {/* Description */}
          <Typography
            sx={{
              fontSize: '0.875rem',
              fontWeight: 400,
              lineHeight: '20px',
              color: '#595362',
              mb: 2,
            }}
          >
            Check the data to confirm if it's an anomaly. If so, assign someone to identify the
            issue. If not, close the anomaly.
          </Typography>

          {/* Todo Checkbox */}
          <Box
            sx={{
              bgcolor: '#FAFAFA',
              border: '1px solid #EAE9EB',
              borderRadius: 1,
              p: 1,
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={assignChecked}
                  onChange={(e) => setAssignChecked(e.target.checked)}
                  size="small"
                  sx={{
                    color: '#D7D5DA',
                    p: 0,
                    '&.Mui-checked': {
                      color: '#7F56D9',
                    },
                    '& .MuiSvgIcon-root': {
                      fontSize: 16,
                    },
                  }}
                />
              }
              label={
                <Typography
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: 400,
                    lineHeight: '20px',
                    color: '#595362',
                  }}
                >
                  Assign someone to identify the issue
                </Typography>
              }
              sx={{ m: 0, gap: 1 }}
            />
          </Box>
        </Box>
      </Box>

      {/* Action Buttons */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Button
          variant="contained"
          startIcon={<Check sx={{ fontSize: 20 }} />}
          onClick={onMarkValidated}
          fullWidth
          sx={{
            bgcolor: '#7D46D7',
            color: 'white',
            textTransform: 'none',
            fontSize: '1rem',
            fontWeight: 600,
            lineHeight: '24px',
            py: '10px',
            px: 2,
            borderRadius: 1,
            border: '2px solid rgba(255, 255, 255, 0.12)',
            boxShadow:
              'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
            '&:hover': {
              bgcolor: '#6941C6',
              boxShadow:
                'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
            },
            '& .MuiButton-startIcon': {
              marginRight: 0.75,
            },
          }}
        >
          Mark as validated
        </Button>
        <Button
          variant="outlined"
          startIcon={<Close sx={{ fontSize: 20 }} />}
          onClick={onCloseAnomaly}
          fullWidth
          sx={{
            bgcolor: 'white',
            color: '#474151',
            borderColor: '#D7D5DA',
            textTransform: 'none',
            fontSize: '1rem',
            fontWeight: 600,
            lineHeight: '24px',
            py: '10px',
            px: 2,
            borderRadius: 1,
            boxShadow:
              'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
            '&:hover': {
              bgcolor: '#F9FAFB',
              borderColor: '#D7D5DA',
              boxShadow:
                'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
            },
            '& .MuiButton-startIcon': {
              marginRight: 0.75,
            },
          }}
        >
          Close anomaly
        </Button>
      </Box>
    </Paper>
  );
};

export default ValidateAnomalyCard;

