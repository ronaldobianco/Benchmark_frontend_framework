import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  SelectChangeEvent,
} from '@mui/material';
import { AccessTime, KeyboardArrowDown, FiberManualRecord } from '@mui/icons-material';

interface AnomalyManagementCardProps {
  status: string;
  responsible: string;
  rootCause: string;
  statusDuration?: string;
  onStatusChange?: (value: string) => void;
  onResponsibleChange?: (value: string) => void;
  onRootCauseChange?: (value: string) => void;
}

const AnomalyManagementCard: React.FC<AnomalyManagementCardProps> = ({
  status,
  responsible,
  rootCause,
  statusDuration = 'In this status for 4 days',
  onStatusChange,
  onResponsibleChange,
  onRootCauseChange,
}) => {
  const statusOptions = [
    { value: 'new', label: 'New', color: '#1570EF' },
    { value: 'in_progress', label: 'In Progress', color: '#F79009' },
    { value: 'validated', label: 'Validated', color: '#17B26A' },
    { value: 'closed', label: 'Closed', color: '#667085' },
  ];

  const currentStatus = statusOptions.find((opt) => opt.value === status) || statusOptions[0];

  const handleStatusChange = (event: SelectChangeEvent) => {
    onStatusChange?.(event.target.value);
  };

  const handleResponsibleChange = (event: SelectChangeEvent) => {
    onResponsibleChange?.(event.target.value);
  };

  const handleRootCauseChange = (event: SelectChangeEvent) => {
    onRootCauseChange?.(event.target.value);
  };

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
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography
          sx={{
            fontSize: '1rem',
            fontWeight: 600,
            lineHeight: '24px',
            color: '#1E1827',
            mb: 0.25,
          }}
        >
          Anomaly management
        </Typography>
        <Typography
          sx={{
            fontSize: '0.875rem',
            fontWeight: 400,
            lineHeight: '20px',
            color: '#595362',
          }}
        >
          Track status, assign a responsible person
          <br />
          and the root cause
        </Typography>
      </Box>

      {/* Status Field */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
          <InputLabel
            shrink
            sx={{
              position: 'static',
              transform: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: '#474151',
              mb: 0,
            }}
          >
            Status
          </InputLabel>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTime sx={{ fontSize: 16, color: '#777180' }} />
            <Typography sx={{ fontSize: '0.75rem', color: '#777180' }}>
              {statusDuration}
            </Typography>
          </Box>
        </Box>
        <Select
          value={status}
          onChange={handleStatusChange}
          IconComponent={KeyboardArrowDown}
          renderValue={(value) => {
            const selected = statusOptions.find((opt) => opt.value === value);
            return (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FiberManualRecord sx={{ fontSize: 8, color: selected?.color }} />
                <Typography sx={{ fontSize: '1rem', fontWeight: 500, color: selected?.color }}>
                  {selected?.label}
                </Typography>
              </Box>
            );
          }}
          sx={{
            bgcolor: 'white',
            borderRadius: 1,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#D7D5DA',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#D7D5DA',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#7F56D9',
            },
            '& .MuiSelect-icon': {
              fontSize: 16,
              color: '#667085',
            },
            boxShadow:
              'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
          }}
        >
          {statusOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FiberManualRecord sx={{ fontSize: 8, color: option.color }} />
                <Typography sx={{ fontSize: '1rem', fontWeight: 500, color: option.color }}>
                  {option.label}
                </Typography>
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Responsible Field */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel
          shrink
          sx={{
            position: 'static',
            transform: 'none',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: '#474151',
            mb: 0.75,
          }}
        >
          Responsible
        </InputLabel>
        <Select
          value={responsible}
          onChange={handleResponsibleChange}
          displayEmpty
          IconComponent={KeyboardArrowDown}
          sx={{
            bgcolor: 'white',
            borderRadius: 1,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#D7D5DA',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#D7D5DA',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#7F56D9',
            },
            '& .MuiSelect-icon': {
              fontSize: 16,
              color: '#667085',
            },
            boxShadow:
              'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
          }}
        >
          <MenuItem value="" sx={{ color: '#777180' }}>
            Select a responsible
          </MenuItem>
          <MenuItem value="john_doe">John Doe</MenuItem>
          <MenuItem value="jane_smith">Jane Smith</MenuItem>
          <MenuItem value="bob_johnson">Bob Johnson</MenuItem>
        </Select>
      </FormControl>

      {/* Root Cause Field */}
      <FormControl fullWidth>
        <InputLabel
          shrink
          sx={{
            position: 'static',
            transform: 'none',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: '#474151',
            mb: 0.75,
          }}
        >
          Root cause
        </InputLabel>
        <Select
          value={rootCause}
          onChange={handleRootCauseChange}
          displayEmpty
          IconComponent={KeyboardArrowDown}
          sx={{
            bgcolor: 'white',
            borderRadius: 1,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#D7D5DA',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#D7D5DA',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#7F56D9',
            },
            '& .MuiSelect-icon': {
              fontSize: 16,
              color: '#667085',
            },
            boxShadow:
              'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
          }}
        >
          <MenuItem value="" sx={{ color: '#777180' }}>
            Select a root cause
          </MenuItem>
          <MenuItem value="equipment_failure">Equipment Failure</MenuItem>
          <MenuItem value="operational_issue">Operational Issue</MenuItem>
          <MenuItem value="data_error">Data Error</MenuItem>
          <MenuItem value="external_factor">External Factor</MenuItem>
        </Select>
      </FormControl>
    </Paper>
  );
};

export default AnomalyManagementCard;

