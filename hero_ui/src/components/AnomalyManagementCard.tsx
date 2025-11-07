import React from 'react';
import { Card, CardBody, Select, SelectItem } from '@heroui/react';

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
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1E1827', marginBottom: '4px' }}>
            Anomaly management
          </h3>
          <p style={{ fontSize: '14px', fontWeight: 400, color: '#595362' }}>
            Track status, assign a responsible person
            <br />
            and the root cause
          </p>
        </div>

        {/* Status Field */}
        <div style={{ marginBottom: '16px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '6px',
            }}
          >
            <label style={{ fontSize: '14px', fontWeight: 500, color: '#474151' }}>Status</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '16px' }}>⏱</span>
              <span style={{ fontSize: '12px', color: '#777180' }}>{statusDuration}</span>
            </div>
          </div>
          <Select
            selectedKeys={[status]}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onStatusChange?.(e.target.value)}
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
            }}
            renderValue={() => (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: currentStatus.color,
                  }}
                />
                <span style={{ fontSize: '16px', fontWeight: 500, color: currentStatus.color }}>
                  {currentStatus.label}
                </span>
              </div>
            )}
          >
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: option.color,
                    }}
                  />
                  <span style={{ fontSize: '16px', fontWeight: 500, color: option.color }}>
                    {option.label}
                  </span>
                </div>
              </SelectItem>
            ))}
          </Select>
        </div>

        {/* Responsible Field */}
        <div style={{ marginBottom: '16px' }}>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#474151',
              marginBottom: '6px',
            }}
          >
            Responsible
          </label>
          <Select
            placeholder="Select a responsible"
            selectedKeys={responsible ? [responsible] : []}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onResponsibleChange?.(e.target.value)}
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
            }}
          >
            <SelectItem key="john_doe" value="john_doe">
              John Doe
            </SelectItem>
            <SelectItem key="jane_smith" value="jane_smith">
              Jane Smith
            </SelectItem>
            <SelectItem key="bob_johnson" value="bob_johnson">
              Bob Johnson
            </SelectItem>
          </Select>
        </div>

        {/* Root Cause Field */}
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#474151',
              marginBottom: '6px',
            }}
          >
            Root cause
          </label>
          <Select
            placeholder="Select a root cause"
            selectedKeys={rootCause ? [rootCause] : []}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onRootCauseChange?.(e.target.value)}
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
            }}
          >
            <SelectItem key="equipment_failure" value="equipment_failure">
              Equipment Failure
            </SelectItem>
            <SelectItem key="operational_issue" value="operational_issue">
              Operational Issue
            </SelectItem>
            <SelectItem key="data_error" value="data_error">
              Data Error
            </SelectItem>
            <SelectItem key="external_factor" value="external_factor">
              External Factor
            </SelectItem>
          </Select>
        </div>
      </CardBody>
    </Card>
  );
};

export default AnomalyManagementCard;

