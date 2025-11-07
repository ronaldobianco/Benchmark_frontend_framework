import React, { useState } from 'react';
import { Card, CardBody, Textarea, Button, Chip } from '@heroui/react';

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
    <Card
      style={{
        backgroundColor: 'white',
        border: '1px solid #EAECF0',
        boxShadow: '0px 4px 6px -1px rgba(13, 10, 18, 0.1), 0px 2px 4px -2px rgba(13, 10, 18, 0.06)',
        borderRadius: '16px',
        padding: '20px',
      }}
    >
      <CardBody style={{ padding: 0 }}>
        {/* Header */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1E1827' }}>Activities</h3>
            <Chip
              style={{
                height: '22px',
                backgroundColor: '#F9F6FE',
                border: '1px solid #E4D9FB',
                fontSize: '12px',
                fontWeight: 500,
                color: '#6934BC',
                padding: '2px 8px',
              }}
            >
              {activities.length}
            </Chip>
          </div>
          <p style={{ fontSize: '14px', fontWeight: 400, color: '#595362' }}>
            Track all activities, status changes, and comments related to this anomaly
          </p>
        </div>

        {/* Comment Input Area */}
        <div
          style={{
            backgroundColor: '#FAFAFA',
            border: '1px solid #EAE9EB',
            borderRadius: '8px',
            padding: '8px',
            marginBottom: '16px',
          }}
        >
          <Textarea
            placeholder="Add a comment..."
            value={comment}
            onValueChange={(value: string) => {
              if (value.length <= maxLength) {
                setComment(value);
              }
            }}
            onKeyDown={handleKeyDown}
            minRows={3}
            style={{
              marginBottom: '8px',
              backgroundColor: 'white',
              fontSize: '16px',
            }}
          />
          <p style={{ fontSize: '12px', color: '#777180', marginBottom: '8px' }}>
            {comment.length}/{maxLength}
          </p>
          <div
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <p style={{ fontSize: '12px', color: '#777180' }}>
              Press cmd/ctrl + enter to add comment
            </p>
            <Button
              onClick={handleAddComment}
              isDisabled={!comment.trim()}
              style={{
                backgroundColor: !comment.trim() ? '#D7D5DA' : '#7D46D7',
                color: 'white',
                fontSize: '14px',
                fontWeight: 600,
                padding: '8px 12px',
                borderRadius: '8px',
                border: '2px solid rgba(255, 255, 255, 0.12)',
                boxShadow:
                  'inset 0px 0px 0px 1px rgba(13, 10, 18, 0.18), inset 0px -2px 0px 0px rgba(13, 10, 18, 0.05)',
              }}
            >
              Add comment
            </Button>
          </div>
        </div>

        {/* Activities Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {activities.map((activity) => (
            <div key={activity.id} style={{ display: 'flex', gap: '12px' }}>
              {/* Dot Indicator */}
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: '#1570EF',
                    border: '2px solid #D1E9FF',
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                {/* Badges */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                  <Chip
                    style={{
                      height: '22px',
                      backgroundColor: '#FAFAFA',
                      border: '1px solid #EAE9EB',
                      fontSize: '12px',
                      fontWeight: 500,
                      color: '#474151',
                      borderRadius: '6px',
                      padding: '2px 6px',
                    }}
                  >
                    {activity.type}
                  </Chip>
                  {activity.status && (
                    <Chip
                      style={{
                        height: '22px',
                        backgroundColor: '#F9F6FE',
                        border: '1px solid #E4D9FB',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: '#6934BC',
                        borderRadius: '6px',
                        padding: '2px 6px',
                      }}
                    >
                      {activity.status}
                    </Chip>
                  )}
                </div>

                {/* Message */}
                <p
                  style={{
                    fontSize: '14px',
                    fontWeight: 400,
                    color: '#474151',
                    marginBottom: '4px',
                  }}
                >
                  {activity.message}
                </p>

                {/* Metadata */}
                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: '#777180' }}>
                    {activity.author}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 400, color: '#777180' }}>•</span>
                  <span style={{ fontSize: '12px', fontWeight: 400, color: '#777180' }}>
                    {activity.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};

export default ActivitiesCard;

