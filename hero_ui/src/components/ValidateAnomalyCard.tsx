import React, { useState } from 'react';
import { Card, CardBody, Button, Checkbox } from '@heroui/react';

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
    <Card
      style={{
        marginBottom: '24px',
        backgroundColor: 'white',
        border: '1px solid #EAECF0',
        boxShadow: '0px 4px 6px -1px rgba(13, 10, 18, 0.1), 0px 2px 4px -2px rgba(13, 10, 18, 0.06)',
        borderRadius: '16px',
        padding: '20px',
      }}
    >
      <CardBody style={{ padding: 0 }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
          {/* Featured Icon */}
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: '#F9F6FE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              fontSize: '24px',
            }}
          >
            ✓
          </div>

          {/* Content */}
          <div style={{ flex: 1 }}>
            {/* Header */}
            <div
              style={{
                height: '48px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <p style={{ fontSize: '12px', fontWeight: 500, color: '#522B89' }}>
                Recommended next step
              </p>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1E1827' }}>
                Validate anomaly
              </h3>
            </div>

            {/* Description */}
            <p
              style={{
                fontSize: '14px',
                fontWeight: 400,
                color: '#595362',
                marginBottom: '16px',
              }}
            >
              Check the data to confirm if it's an anomaly. If so, assign someone to identify the
              issue. If not, close the anomaly.
            </p>

            {/* Todo Checkbox */}
            <div
              style={{
                backgroundColor: '#FAFAFA',
                border: '1px solid #EAE9EB',
                borderRadius: '8px',
                padding: '8px',
              }}
            >
              <Checkbox
                isSelected={assignChecked}
                onValueChange={setAssignChecked}
                size="sm"
                style={{
                  fontSize: '14px',
                  fontWeight: 400,
                  color: '#595362',
                }}
              >
                Assign someone to identify the issue
              </Checkbox>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Button
            onClick={onMarkValidated}
            style={{
              width: '100%',
              backgroundColor: '#7D46D7',
              color: 'white',
              fontSize: '16px',
              fontWeight: 600,
              padding: '10px 16px',
              borderRadius: '8px',
              border: '2px solid rgba(255, 255, 255, 0.12)',
              boxShadow:
                'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <span style={{ fontSize: '20px' }}>✓</span>
            Mark as validated
          </Button>
          <Button
            onClick={onCloseAnomaly}
            variant="bordered"
            style={{
              width: '100%',
              backgroundColor: 'white',
              color: '#474151',
              borderColor: '#D7D5DA',
              fontSize: '16px',
              fontWeight: 600,
              padding: '10px 16px',
              borderRadius: '8px',
              boxShadow:
                'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <span style={{ fontSize: '20px' }}>✕</span>
            Close anomaly
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default ValidateAnomalyCard;

