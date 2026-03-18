'use client';

import { Flag, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Task } from '@/lib/dummy-data';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

const priorityConfig = {
  URGENT: { variant: 'urgent' as const, label: 'Urgent', icon: <Flag className="h-3 w-3" /> },
  HIGH:   { variant: 'high'   as const, label: 'High',   icon: null },
  MEDIUM: { variant: 'medium' as const, label: 'Medium', icon: null },
  LOW:    { variant: 'low'    as const, label: 'Low',    icon: null },
  NONE:   null,
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const priority = priorityConfig[task.priority];

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-lg border border-slate-200 bg-white p-3 shadow-sm hover:shadow-md transition-shadow"
    >
      <p className="text-sm font-medium text-slate-900">{task.title}</p>

      {task.description && (
        <p className="mt-1 text-xs text-slate-500 line-clamp-2">{task.description}</p>
      )}

      {(priority || task.dueDate) && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {priority && (
            <Badge variant={priority.variant}>
              {priority.icon}
              {priority.label}
            </Badge>
          )}

          {task.dueDate && (
            <Badge variant="default">
              <Calendar className="h-3 w-3" />
              {formatDate(task.dueDate)}
            </Badge>
          )}
        </div>
      )}
    </button>
  );
}
