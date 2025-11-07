import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Chip } from '@mui/material';
import { FiberManualRecord } from '@mui/icons-material';

interface Activity {
  id: string;
  type: string;
  status?: string;
  message: string;
  author: string;
  timestamp: string;
}

interface ActivitiesCardProps {
  activities?: Activity[];
  onAddComment?: (comment: string) => void;
}

const ActivitiesCard: React.FC<ActivitiesCardProps> = ({ activities = [], onAddComment }) => {
  const [comment, setComment] = useState('');
  const maxLength = 200;

  const handleAddComment = () => {
    if (comment.trim() && onAddComment) {
      onAddComment(comment.trim());
      setComment('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleAddComment();
    }
  };

  return (
    <Paper
      sx={{
        p: 2.5,
        bgcolor: 'white',
        border: '1px solid #EAECF0',
        boxShadow: '0px 4px 6px -1px rgba(13, 10, 18, 0.1), 0px 2px 4px -2px rgba(13, 10, 18, 0.06)',
        borderRadius: 2,
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25 }}>
          <Typography
            sx={{
              fontSize: '1rem',
              fontWeight: 600,
              lineHeight: '24px',
              color: '#1E1827',
            }}
          >
            Activities
          </Typography>
          <Chip
            label={activities.length}
            sx={{
              height: 22,
              bgcolor: '#F9F6FE',
              border: '1px solid #E4D9FB',
              fontSize: '0.75rem',
              fontWeight: 500,
              color: '#6934BC',
              '& .MuiChip-label': {
                px: 1,
              },
            }}
          />
        </Box>
        <Typography
          sx={{
            fontSize: '0.875rem',
            fontWeight: 400,
            lineHeight: '20px',
            color: '#595362',
          }}
        >
          Track all activities, status changes, and comments related to this anomaly
        </Typography>
      </Box>

      {/* Comment Input Area */}
      <Box
        sx={{
          bgcolor: '#FAFAFA',
          border: '1px solid #EAE9EB',
          borderRadius: 1,
          p: 1,
          mb: 2,
        }}
      >
        <TextField
          multiline
          rows={3}
          fullWidth
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => {
            if (e.target.value.length <= maxLength) {
              setComment(e.target.value);
            }
          }}
          onKeyDown={handleKeyDown}
          sx={{
            mb: 1,
            '& .MuiOutlinedInput-root': {
              bgcolor: 'white',
              fontSize: '1rem',
              lineHeight: '24px',
              '& fieldset': {
                borderColor: '#D7D5DA',
              },
              '&:hover fieldset': {
                borderColor: '#D7D5DA',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#7F56D9',
              },
            },
            '& .MuiOutlinedInput-input': {
              color: '#1E1827',
              '&::placeholder': {
                color: '#777180',
                opacity: 1,
              },
            },
          }}
          InputProps={{
            sx: {
              boxShadow:
                'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
            },
          }}
        />
        <Typography
          sx={{
            fontSize: '0.75rem',
            color: '#777180',
            lineHeight: '18px',
            mb: 1,
          }}
        >
          {comment.length}/{maxLength}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography
            sx={{
              fontSize: '0.75rem',
              color: '#777180',
              lineHeight: '18px',
            }}
          >
            Press cmd/ctrl + enter to add comment
          </Typography>
          <Button
            variant="contained"
            onClick={handleAddComment}
            disabled={!comment.trim()}
            sx={{
              bgcolor: '#7D46D7',
              color: 'white',
              textTransform: 'none',
              fontSize: '0.875rem',
              fontWeight: 600,
              lineHeight: '20px',
              py: 1,
              px: 1.5,
              borderRadius: 1,
              border: '2px solid rgba(255, 255, 255, 0.12)',
              boxShadow:
                'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
              '&:hover': {
                bgcolor: '#6941C6',
              },
              '&:disabled': {
                bgcolor: '#D7D5DA',
                color: '#A8A4AE',
              },
            }}
          >
            Add comment
          </Button>
        </Box>
      </Box>

      {/* Activities Feed */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {activities.map((activity) => (
          <Box key={activity.id} sx={{ display: 'flex', gap: 1.5 }}>
            {/* Dot Indicator */}
            <Box
              sx={{
                width: 22,
                height: 22,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FiberManualRecord
                sx={{
                  fontSize: 10,
                  color: '#1570EF',
                  border: '2px solid #D1E9FF',
                  borderRadius: '50%',
                }}
              />
            </Box>

            {/* Content */}
            <Box sx={{ flex: 1 }}>
              {/* Badges */}
              <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                <Chip
                  label={activity.type}
                  sx={{
                    height: 22,
                    bgcolor: '#FAFAFA',
                    border: '1px solid #EAE9EB',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: '#474151',
                    borderRadius: 0.75,
                    '& .MuiChip-label': {
                      px: 0.75,
                    },
                  }}
                />
                {activity.status && (
                  <Chip
                    label={activity.status}
                    sx={{
                      height: 22,
                      bgcolor: '#F9F6FE',
                      border: '1px solid #E4D9FB',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      color: '#6934BC',
                      borderRadius: 0.75,
                      '& .MuiChip-label': {
                        px: 0.75,
                      },
                    }}
                  />
                )}
              </Box>

              {/* Message */}
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: 400,
                  lineHeight: '20px',
                  color: '#474151',
                  mb: 0.5,
                }}
              >
                {activity.message}
              </Typography>

              {/* Metadata */}
              <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                <Typography
                  sx={{
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    lineHeight: '18px',
                    color: '#777180',
                  }}
                >
                  {activity.author}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.75rem',
                    fontWeight: 400,
                    lineHeight: '18px',
                    color: '#777180',
                  }}
                >
                  •
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.75rem',
                    fontWeight: 400,
                    lineHeight: '18px',
                    color: '#777180',
                  }}
                >
                  {activity.timestamp}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default ActivitiesCard;

