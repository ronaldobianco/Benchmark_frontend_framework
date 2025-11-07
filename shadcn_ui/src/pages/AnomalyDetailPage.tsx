import React, { useState } from 'react';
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
    <div className="flex min-h-screen bg-[#F9FAFB]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 ml-[68px] pt-0 pb-8 px-8 overflow-auto">
        {/* Header Navigation */}
        <Header breadcrumbs={mockAnomalyData.breadcrumbs} />

        {/* Page Header */}
        <PageHeader
          label="Time of anomaly"
          title={mockAnomalyData.timestamp}
          badges={mockAnomalyData.badges}
          currentDate={mockAnomalyData.currentDate}
          onPrevious={() => console.log('Previous')}
          onNext={() => console.log('Next')}
          onViewAll={() => console.log('View all')}
        />

        <div className="flex gap-6 mt-6">
          {/* Left Column */}
          <div className="flex-1" style={{ maxWidth: 'calc(100% - 456px)' }}>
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
            <AnomalyInsightsCard />

            {/* Activities Section */}
            <ActivitiesCard activities={activities} onAddComment={handleAddComment} />
          </div>

          {/* Right Sidebar */}
          <div className="w-[432px] shrink-0">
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnomalyDetailPage;
