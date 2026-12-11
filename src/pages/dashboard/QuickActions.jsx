import React from 'react';
import { Plus } from 'lucide-react';

export default function QuickActions({ actions, onAction }) {
  return (
    <div className="panel">
      <h2>Quick Actions</h2>
      <div className="two">
        {actions.map((x) => (
          <button className="quick" key={x} onClick={() => onAction(x)}>
            <Plus size={22} />
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
