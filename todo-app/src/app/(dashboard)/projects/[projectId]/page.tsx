'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, Kanban, List, CalendarDays, Plus } from 'lucide-react';
import { tasks as allTasks, projects, Task } from '@/src/lib/dummy-data';
import { Tabs } from '@/src/components/ui/tabs';
import { BoardView } from '@/src/components/tasks/board-view';
import { TaskDetailPanel } from '@/src/components/tasks/task-detail-panel';
import { CreateTaskDialog } from '@/src/components/tasks/create-task-dialog';
import { Button } from '@/src/components/ui/button';

type ViewMode = 'board' | 'list' | 'calendar';

const VIEW_TABS = [
  { id: 'board',    label: 'Board',    icon: <Kanban className="h-4 w-4" /> },
  { id: 'list',     label: 'List',     icon: <List className="h-4 w-4" /> },
  { id: 'calendar', label: 'Calendar', icon: <CalendarDays className="h-4 w-4" /> },
];

export default function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = React.use(params);
  const project = projects.find((p) => p.id === projectId);

  const [view, setView]                 = useState<ViewMode>('board');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [createTaskOpen, setCreateTask] = useState(false);
  const [localTasks, setLocalTasks]     = useState<Task[]>(allTasks);

  const projectTasks = useMemo(
    () => localTasks.filter((t) => t.projectId === projectId),
    [localTasks, projectId]
  );

  function handleTaskClick(task: Task) {
    setSelectedTask(task);
  }

  function handleCreateTask(task: Task) {
    setLocalTasks((prev) => [...prev, { ...task, projectId }]);
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-lg font-semibold text-slate-900">Project not found</p>
        <p className="mt-1 text-sm text-slate-500">
          No project matching &quot;{projectId}&quot; exists.
        </p>
        <Link href="/projects" className="mt-6">
          <Button variant="secondary" size="md">
            <ArrowLeft size={14} className="mr-1.5" />
            Back to Projects
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Back link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors w-fit"
      >
        <ArrowLeft size={14} />
        All Projects
      </Link>

      {/* Project header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="h-9 w-9 rounded-lg shrink-0"
            style={{ backgroundColor: project.color }}
          />
          <div>
            <h1 className="text-xl font-bold text-slate-900">{project.name}</h1>
            {project.description && (
              <p className="text-sm text-slate-500">{project.description}</p>
            )}
          </div>
        </div>

        <Button variant="primary" size="md" onClick={() => setCreateTask(true)}>
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      {/* View tabs */}
      <Tabs
        tabs={VIEW_TABS}
        active={view}
        onChange={(id) => setView(id as ViewMode)}
      />

      {/* Content */}
      {view === 'board' ? (
        <BoardView tasks={projectTasks} onTaskClick={handleTaskClick} onCreateTask={() => setCreateTask(true)} />
      ) : (
        <div className="flex items-center justify-center h-48 rounded-xl border border-dashed border-slate-200">
          <p className="text-sm text-slate-400">
            {view === 'list' ? 'List' : 'Calendar'} view coming soon!
          </p>
        </div>
      )}

      {/* Task detail overlay */}
      {selectedTask && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/30"
            onClick={() => setSelectedTask(null)}
          />
          <TaskDetailPanel task={selectedTask} onClose={() => setSelectedTask(null)} />
        </>
      )}

      {/* Create task dialog */}
      <CreateTaskDialog
        open={createTaskOpen}
        onClose={() => setCreateTask(false)}
        onCreateTask={handleCreateTask}
      />
    </div>
  );
}
