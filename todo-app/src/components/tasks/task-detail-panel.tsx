'use client';

import { X, Flag, Calendar, AlignLeft, Activity } from 'lucide-react';
import { Badge, BadgeVariant } from '@/components/ui/Badge';
import { Task, TaskStatus, TaskPriority } from '@/lib/dummy-data';

interface TaskDetailPanelProps {
  task: Task;
  onClose: () => void;
}

const statusConfig: Record<TaskStatus, { variant: BadgeVariant; label: string }> = {
  BACKLOG:     { variant: 'default',  label: 'Backlog'     },
  TODO:        { variant: 'info',     label: 'To Do'       },
  IN_PROGRESS: { variant: 'warning',  label: 'In Progress' },
  IN_REVIEW:   { variant: 'work',     label: 'In Review'   },
  DONE:        { variant: 'success',  label: 'Done'        },
};

const priorityConfig: Record<TaskPriority, { variant: BadgeVariant; label: string } | null> = {
  URGENT: { variant: 'urgent', label: 'Urgent' },
  HIGH:   { variant: 'high',   label: 'High'   },
  MEDIUM: { variant: 'medium', label: 'Medium' },
  LOW:    { variant: 'low',    label: 'Low'    },
  NONE:   null,
};

function formatDate(dateStr: string) {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function TaskDetailPanel({ task, onClose }: TaskDetailPanelProps) {
  const status   = statusConfig[task.status];
  const priority = priorityConfig[task.priority];
  const dueDate  = formatDate(task.dueDate);

  return (
    <div className="fixed right-0 top-0 h-full w-full sm:max-w-lg z-50 bg-white shadow-2xl flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-100">
        <h2 className="text-lg font-semibold text-slate-900 leading-snug">{task.title}</h2>
        <button
          onClick={onClose}
          className="shrink-0 rounded-md p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close panel"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Fields */}
      <div className="flex flex-col gap-5 px-6 py-6 overflow-y-auto">
        {/* Status */}
        <div className="flex items-center gap-3">
          <Activity className="h-4 w-4 text-slate-400 shrink-0" />
          <span className="w-24 text-sm text-slate-500">Status</span>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>

        {/* Priority */}
        <div className="flex items-center gap-3">
          <Flag className="h-4 w-4 text-slate-400 shrink-0" />
          <span className="w-24 text-sm text-slate-500">Priority</span>
          {priority
            ? <Badge variant={priority.variant}>{priority.label}</Badge>
            : <span className="text-sm text-slate-400">None</span>
          }
        </div>

        {/* Due date */}
        <div className="flex items-center gap-3">
          <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
          <span className="w-24 text-sm text-slate-500">Due Date</span>
          {dueDate
            ? <span className="text-sm text-slate-700">{dueDate}</span>
            : <span className="text-sm text-slate-400">No due date</span>
          }
        </div>

        {/* Description */}
        {task.description && (
          <div className="flex gap-3 pt-1">
            <AlignLeft className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-slate-500 mb-1">Description</p>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{task.description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
