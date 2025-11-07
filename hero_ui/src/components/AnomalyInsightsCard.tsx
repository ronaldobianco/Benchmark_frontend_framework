import React, { useState } from 'react';
import { Card, CardBody, Button } from '@heroui/react';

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
    <Card
      style={{
        marginBottom: '24px',
        backgroundColor: 'white',
        border: '1px solid #EAECF0',
        boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
        borderRadius: '16px',
        padding: '20px',
      }}
    >
      <CardBody style={{ padding: 0 }}>
        {/* Header */}
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#101828', marginBottom: '4px' }}>
            Anomaly Insights
          </h3>
          <p style={{ fontSize: '14px', fontWeight: 400, color: '#475467' }}>
            View energy patterns and other anomalies to identify unusual consumption
          </p>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            marginBottom: '16px',
            backgroundColor: '#F9FAFB',
            padding: '4px',
            borderRadius: '12px',
          }}
        >
          <Button
            onClick={() => handleViewChange('timeline')}
            style={{
              flex: 1,
              textTransform: 'none',
              fontSize: '14px',
              fontWeight: 600,
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: activeView === 'timeline' ? 'white' : 'transparent',
              color: activeView === 'timeline' ? '#7F56D9' : '#595362',
              boxShadow: activeView === 'timeline' ? '0px 1px 2px rgba(16, 24, 40, 0.05)' : 'none',
              border: 'none',
            }}
          >
            Timeline
          </Button>
          <Button
            onClick={() => handleViewChange('heatmap')}
            style={{
              flex: 1,
              textTransform: 'none',
              fontSize: '14px',
              fontWeight: 600,
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: activeView === 'heatmap' ? 'white' : 'transparent',
              color: activeView === 'heatmap' ? '#7F56D9' : '#595362',
              boxShadow: activeView === 'heatmap' ? '0px 1px 2px rgba(16, 24, 40, 0.05)' : 'none',
              border: 'none',
            }}
          >
            Heatmap
          </Button>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', fontWeight: 500, color: '#595362', marginRight: '4px' }}>
            View
          </span>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 12px',
                backgroundColor: activeFilter === filter.id ? 'white' : 'transparent',
                border: '1px solid #D0D5DD',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 500,
                color: '#344054',
                cursor: 'pointer',
                height: '32px',
              }}
            >
              <span style={{ fontSize: '14px', color: '#98A2B3' }}>❓</span>
              {filter.label}
            </button>
          ))}
        </div>

        {/* Chart Area */}
        <div
          style={{
            height: '350px',
            backgroundColor: '#FAFAFA',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #EAECF0',
            marginBottom: '16px',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <span style={{ color: '#667085', fontSize: '14px' }}>
              Chart visualization ({activeView} - {activeFilter})
            </span>
            <br />
            <span style={{ fontSize: '12px', color: '#98A2B3' }}>
              Placeholder for actual chart implementation
            </span>
          </div>
        </div>

        {/* Legend */}
        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'flex-end' }}
        >
          {legends.map((legend, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {legend.isLine ? (
                <div
                  style={{
                    width: '8px',
                    height: '2px',
                    backgroundColor: legend.color,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: legend.color,
                    border: '0.5px solid rgba(0,0,0,0.1)',
                  }}
                />
              )}
              <span style={{ fontSize: '12px', fontWeight: 400, color: '#595362' }}>
                {legend.label}
              </span>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};

export default AnomalyInsightsCard;

