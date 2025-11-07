import React from 'react';
import { Box, Breadcrumbs, Link, IconButton, Avatar, Typography } from '@mui/material';
import { Home, ChevronRight, NotificationsNone, Settings } from '@mui/icons-material';

interface HeaderProps {
  breadcrumbs: Array<{
    label: string;
    href?: string;
    isActive?: boolean;
  }>;
}

const Header: React.FC<HeaderProps> = ({ breadcrumbs }) => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs
        separator={<ChevronRight sx={{ fontSize: '10.667px', color: '#A8A4AE' }} />}
        sx={{
          '& .MuiBreadcrumbs-ol': {
            alignItems: 'center',
          },
        }}
      >
        {/* Home Icon */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            color: '#A8A4AE',
            '&:hover': { color: '#777180' },
            cursor: 'pointer',
          }}
        >
          <Home sx={{ fontSize: '16.667px' }} />
        </Box>

        {/* Breadcrumb Items */}
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          const isActive = crumb.isActive || isLast;

          if (isLast) {
            return (
              <Typography
                key={index}
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  lineHeight: '20px',
                  color: '#6934bc',
                }}
              >
                {crumb.label}
              </Typography>
            );
          }

          return (
            <Link
              key={index}
              underline="none"
              href={crumb.href || '/'}
              sx={{
                fontSize: '0.875rem',
                fontWeight: 600,
                lineHeight: '20px',
                color: '#777180',
                '&:hover': {
                  color: '#474151',
                },
                cursor: 'pointer',
              }}
            >
              {crumb.label}
            </Link>
          );
        })}
      </Breadcrumbs>

      {/* Right Actions */}
      <Box sx={{ display: 'flex', gap: 0.25, alignItems: 'center' }}>
        <IconButton
          size="small"
          sx={{
            color: '#A8A4AE',
            width: 40,
            height: 40,
            borderRadius: '6px',
            '&:hover': {
              bgcolor: '#F9FAFB',
              color: '#474151',
            },
          }}
        >
          <NotificationsNone sx={{ fontSize: 20 }} />
        </IconButton>
        <IconButton
          size="small"
          sx={{
            color: '#A8A4AE',
            width: 40,
            height: 40,
            borderRadius: '6px',
            '&:hover': {
              bgcolor: '#F9FAFB',
              color: '#474151',
            },
          }}
        >
          <Settings sx={{ fontSize: 20 }} />
        </IconButton>
        <Avatar
          sx={{
            width: 40,
            height: 40,
            bgcolor: '#F2F4F7',
            border: '1px solid rgba(0,0,0,0.08)',
            cursor: 'pointer',
            ml: 1.5,
            '&:hover': {
              borderColor: '#D0D5DD',
            },
          }}
          src="/avatar.png"
        />
      </Box>
    </Box>
  );
};

export default Header;

