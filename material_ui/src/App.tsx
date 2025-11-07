import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AnomalyDetailPage from './pages/AnomalyDetailPage';

const theme = createTheme({
  palette: {
    primary: {
      main: '#7F56D9',
      light: '#F9F5FF',
      dark: '#6941C6',
    },
    error: {
      main: '#D92D20',
    },
    grey: {
      50: '#F9FAFB',
      100: '#F2F4F7',
      300: '#D0D5DD',
      500: '#667085',
      600: '#475467',
      700: '#344054',
    },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h4: {
      fontWeight: 600,
      fontSize: '1.875rem',
      lineHeight: 1.2,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.3,
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.4,
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0px 1px 2px rgba(16, 24, 40, 0.05)',
    '0px 1px 3px rgba(16, 24, 40, 0.1), 0px 1px 2px rgba(16, 24, 40, 0.06)',
    ...Array(22).fill('0px 4px 8px rgba(16, 24, 40, 0.08)'),
  ] as any,
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AnomalyDetailPage />
    </ThemeProvider>
  );
}

export default App;

