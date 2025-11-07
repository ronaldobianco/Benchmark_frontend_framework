import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Chip,
  Button,
  Divider,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton,
} from '@mui/material';
import {
  TrendingUp,
  HelpOutline,
} from '@mui/icons-material';
import { mockAnomalyData } from '../data/mockAnomalyData';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import PageHeader from '../components/PageHeader';
import EnerseeIntelligenceCard from '../components/EnerseeIntelligenceCard';
import AnomalyInsightsCard from '../components/AnomalyInsightsCard';
import ValidateAnomalyCard from '../components/ValidateAnomalyCard';
import AnomalyManagementCard from '../components/AnomalyManagementCard';
import ActivitiesCard from '../components/ActivitiesCard';

const AnomalyDetailPage: React.FC = () => {
  const [status, setStatus] = useState<string>('new');
  const [responsible, setResponsible] = useState<string>('');
  const [rootCause, setRootCause] = useState<string>('');
  const [chartView, setChartView] = useState<'timeline' | 'heatmap'>('timeline');

  const activities = [
    {
      id: '1',
      type: 'Anomaly created',
      status: 'New',
      message: 'New anomaly detected and alert created',
      author: 'Enersee Intelligence',
      timestamp: '10/05/2025 - 15:47',
    },
  ];

  const handleAddComment = (comment: string) => {
    console.log('Adding comment:', comment);
    // TODO: Add comment to activities
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F9FAFB' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box sx={{ flex: 1, overflow: 'auto' }}>
        <Container maxWidth={false} sx={{ px: 4, py: 2.5, maxWidth: 1440 }}>
          {/* Header */}
          <Box sx={{ mb: 3 }}>
            {/* Top Navigation */}
            <Header
              breadcrumbs={[
                { label: 'Antwerp Tower', href: '/' },
                { label: 'Anomalies', href: '/anomalies' },
                { label: mockAnomalyData.timestamp, isActive: true },
              ]}
            />

            {/* Page Title */}
            <PageHeader
              label="Time of anomaly"
              title={mockAnomalyData.timestamp}
              badges={[
                { icon: 'electricity', label: mockAnomalyData.type },
                { icon: 'meter', label: 'Meter_VDC_0812348_84092384' },
                { icon: 'location', label: mockAnomalyData.location },
              ]}
              currentDate="02/08/2023 - 15h47"
              onPrevious={() => console.log('Previous')}
              onNext={() => console.log('Next')}
              onViewAll={() => console.log('View All')}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: 3 }}>
            {/* Left Column */}
            <Box sx={{ flex: 1, maxWidth: 'calc(100% - 464px)' }}>
              {/* Enersee Intelligence Card */}
              <EnerseeIntelligenceCard
                title={mockAnomalyData.aiInsight.title}
                description={mockAnomalyData.aiInsight.description}
                confidence={mockAnomalyData.aiInsight.confidence}
                dailyImpact={mockAnomalyData.dailyImpact}
                totalImpact={mockAnomalyData.totalImpact}
                aboveBaseline={mockAnomalyData.aboveBaseline}
              />

              {/* Anomaly Insights Section */}
              <AnomalyInsightsCard onViewChange={(view) => setChartView(view)} />

              {/* Activities Section */}
              <ActivitiesCard activities={activities} onAddComment={handleAddComment} />
            </Box>

            {/* Right Sidebar */}
            <Box sx={{ width: 432, flexShrink: 0 }}>
              {/* Validate Anomaly Card */}
              <ValidateAnomalyCard
                onMarkValidated={() => setStatus('validated')}
                onCloseAnomaly={() => setStatus('closed')}
              />

              {/* Anomaly Management Card */}
              <AnomalyManagementCard
                status={status}
                responsible={responsible}
                rootCause={rootCause}
                onStatusChange={setStatus}
                onResponsibleChange={setResponsible}
                onRootCauseChange={setRootCause}
              />
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default AnomalyDetailPage;
