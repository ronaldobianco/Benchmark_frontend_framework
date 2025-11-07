import React, { useState } from 'react';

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
    <div className="bg-white border border-[#EAECF0] shadow-[0px_4px_6px_-1px_rgba(13,10,18,0.1),0px_2px_4px_-2px_rgba(13,10,18,0.06)] rounded-2xl p-5">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-base font-semibold text-[#1E1827]">Activities</h3>
          <span className="px-2 py-0.5 h-[22px] flex items-center text-xs font-medium rounded-md bg-[#F9F6FE] text-[#6934BC] border border-[#E4D9FB]">
            {activities.length}
          </span>
        </div>
        <p className="text-sm font-normal text-[#595362]">
          Track all activities, status changes, and comments related to this anomaly
        </p>
      </div>

      {/* Comment Input Area */}
      <div className="bg-[#FAFAFA] border border-[#EAE9EB] rounded-lg p-2 mb-4">
        <textarea
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => {
            if (e.target.value.length <= maxLength) {
              setComment(e.target.value);
            }
          }}
          onKeyDown={handleKeyDown}
          rows={3}
          className="w-full mb-2 p-0 bg-white rounded border-none text-base resize-none focus:outline-none focus:ring-0"
        />
        <p className="text-xs text-[#777180] mb-2">
          {comment.length}/{maxLength}
        </p>
        <div className="flex justify-between items-center">
          <p className="text-xs text-[#777180]">Press cmd/ctrl + enter to add comment</p>
          <button
            onClick={handleAddComment}
            disabled={!comment.trim()}
            className="px-3 py-2 h-9 bg-[#7D46D7] text-white text-sm font-semibold rounded-lg border-2 border-white/12 shadow-[inset_0px_0px_0px_1px_rgba(13,10,18,0.18),inset_0px_-2px_0px_0px_rgba(13,10,18,0.05)] hover:bg-[#6941C6] disabled:bg-[#D7D5DA] disabled:cursor-not-allowed"
          >
            Add comment
          </button>
        </div>
      </div>

      {/* Activities Feed */}
      <div className="flex flex-col gap-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-3">
            {/* Dot Indicator */}
            <div className="w-[22px] h-[22px] flex items-center justify-center shrink-0">
              <div className="w-2.5 h-2.5 rounded-full bg-[#1570EF] border-2 border-[#D1E9FF]" />
            </div>

            {/* Content */}
            <div className="flex-1">
              {/* Badges */}
              <div className="flex gap-1 mb-2">
                <span className="px-1.5 py-0.5 h-[22px] flex items-center text-xs font-medium rounded-md bg-[#FAFAFA] text-[#474151] border border-[#EAE9EB]">
                  {activity.type}
                </span>
                {activity.status && (
                  <span className="px-1.5 py-0.5 h-[22px] flex items-center text-xs font-medium rounded-md bg-[#F9F6FE] text-[#6934BC] border border-[#E4D9FB]">
                    {activity.status}
                  </span>
                )}
              </div>

              {/* Message */}
              <p className="text-sm font-normal text-[#474151] mb-1">{activity.message}</p>

              {/* Metadata */}
              <div className="flex gap-1 items-center">
                <span className="text-xs font-medium text-[#777180]">{activity.author}</span>
                <span className="text-xs font-normal text-[#777180]">•</span>
                <span className="text-xs font-normal text-[#777180]">{activity.timestamp}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivitiesCard;

