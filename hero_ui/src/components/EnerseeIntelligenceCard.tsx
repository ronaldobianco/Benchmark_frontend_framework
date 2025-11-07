import React from 'react';
import { Card, CardBody, Button, Chip, Divider } from '@heroui/react';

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
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '20px', color: '#7F56D9' }}>🧠</span>
            <span style={{ fontSize: '14px', fontWeight: 500, color: '#522B89' }}>
              Enersee Intelligence
            </span>
            <Chip
              style={{
                backgroundColor: '#F9F6FE',
                color: '#6934BC',
                border: '1px solid #E4D9FB',
                fontSize: '12px',
                fontWeight: 600,
                height: '22px',
                borderRadius: '6px',
                padding: '2px 6px',
              }}
            >
              BETA
            </Chip>
          </div>
          <Button
            size="sm"
            startContent={<span style={{ fontSize: '20px' }}>🧠</span>}
            style={{
              background: 'linear-gradient(122.67deg, #F9F6FE 44.97%, #F0EAFD 100%)',
              border: '1px solid #9566E6',
              color: '#6934BC',
              fontSize: '14px',
              fontWeight: 600,
              height: '32px',
              padding: '8px',
              borderRadius: '8px',
            }}
          >
            Ask Enersee
          </Button>
        </div>

        {/* Content */}
        <div style={{ marginBottom: '8px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1E1827', marginBottom: '4px' }}>
            {title}
          </h3>
          <p style={{ fontSize: '16px', fontWeight: 400, color: '#474151', marginBottom: '8px' }}>
            {description}
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p
              style={{
                fontSize: '12px',
                fontWeight: 400,
                fontStyle: 'italic',
                color: '#777180',
              }}
            >
              {confidence}
            </p>
            <div style={{ display: 'flex', gap: 0 }}>
              <button
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  color: '#777180',
                  fontSize: '16px',
                }}
              >
                👍
              </button>
              <button
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  color: '#777180',
                  fontSize: '16px',
                }}
              >
                👎
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <Divider style={{ margin: '16px 0' }} />

        {/* Impact Metrics */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            gap: '20px',
          }}
        >
          {/* Daily Impact */}
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                marginBottom: '4px',
              }}
            >
              <span style={{ fontSize: '14px', fontWeight: 500, color: '#595362' }}>
                Daily impact
              </span>
              <span style={{ fontSize: '16px', color: '#98A2B3' }}>❓</span>
            </div>
            <div>
              <span style={{ fontSize: '20px', fontWeight: 600, color: '#D92D20' }}>
                +{dailyImpact.value} EUR
              </span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#D92D20' }}>
                /{dailyImpact.unit}
              </span>
            </div>
          </div>

          {/* Total Impact */}
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                marginBottom: '4px',
              }}
            >
              <span style={{ fontSize: '14px', fontWeight: 500, color: '#595362' }}>
                Total impact
              </span>
              <span style={{ fontSize: '16px', color: '#98A2B3' }}>❓</span>
            </div>
            <div>
              <span style={{ fontSize: '20px', fontWeight: 600, color: '#D92D20' }}>
                +{totalImpact.value.toLocaleString()} EUR
              </span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#D92D20' }}>
                /{totalImpact.unit}
              </span>
            </div>
          </div>

          {/* Above Baseline */}
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                marginBottom: '4px',
              }}
            >
              <span style={{ fontSize: '14px', fontWeight: 500, color: '#595362' }}>
                Above baseline
              </span>
              <span style={{ fontSize: '16px', color: '#98A2B3' }}>❓</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <span style={{ fontSize: '20px', color: '#D92D20' }}>📈</span>
              <span style={{ fontSize: '20px', fontWeight: 600, color: '#D92D20' }}>
                +{aboveBaseline.value}%
              </span>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default EnerseeIntelligenceCard;

