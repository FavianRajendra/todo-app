'use client';

import { useMemo } from 'react';
import { Plus, Kanban } from 'lucide-react';
import { Task, TaskStatus } from '@/lib/dummy-data';
import { TaskCard } from './task-card';

interface Column {
  status: TaskStatus;
  label: string;
  dotClass: string;
}

const COLUMNS: Column[] = [
  { status: 'BACKLOG',     label: 'Backlog',     dotClass: 'bg-slate-400'  },
  { status: 'TODO',        label: 'To Do',       dotClass: 'bg-blue-400'   },
  { status: 'IN_PROGRESS', label: 'In Progress', dotClass: 'bg-yellow-400' },
  { status: 'IN_REVIEW',   label: 'In Review',   dotClass: 'bg-purple-400' },
  { status: 'DONE',        label: 'Done',        dotClass: 'bg-green-400'  },
];

interface BoardViewProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onCreateTask?: () => void;
}

export function BoardView({ tasks, onTaskClick, onCreateTask }: BoardViewProps) {
  const grouped = useMemo(() => {
    const map: Record<TaskStatus, Task[]> = {
      BACKLOG: [], TODO: [], IN_PROGRESS: [], IN_REVIEW: [], DONE: [],
    };
    for (const task of tasks) {
      map[task.status].push(task);
    }
    return map;
  }, [tasks]);

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24">
        <Kanban className="h-12 w-12 text-slate-300" />
        <p className="text-sm font-semibold text-slate-500">No tasks yet</p>
        {onCreateTask && (
          <button
            onClick={onCreateTask}
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Create Task
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
      {COLUMNS.map((col) => {
        const colTasks = grouped[col.status];
        return (
          <div key={col.status} className="w-72 shrink-0 bg-slate-100 rounded-lg p-3 flex flex-col gap-2">
            {/* Header */}
            <div className="flex items-center gap-2 px-1">
              <span className={`h-2.5 w-2.5 rounded-full ${col.dotClass}`} />
              <span className="text-sm font-medium text-slate-700">{col.label}</span>
              <span className="ml-auto text-xs font-medium text-slate-400">{colTasks.length}</span>
            </div>

            {/* Tasks */}
            <div className="flex flex-col gap-2">
              {colTasks.map((task) => (
                <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
              ))}
            </div>

            {/* Add task */}
            <button className="mt-1 flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors">
              <Plus className="h-3.5 w-3.5" />
              Add task
            </button>
          </div>
        );
      })}
    </div>
  );
}
