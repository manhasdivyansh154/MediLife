import React from 'react';
import { Inbox } from 'lucide-react';
import './common.css';

export const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No items found',
  description = 'There are no records matching your current filter criteria.',
  actionText,
  onAction
}) => {
  return (
    <div className="empty-state-card">
      <div className="empty-state-icon">
        <Icon size={28} />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-desc">{description}</p>
      {actionText && onAction && (
        <button type="button" className="btn-secondary empty-state-action" onClick={onAction}>
          {actionText}
        </button>
      )}
    </div>
  );
};
