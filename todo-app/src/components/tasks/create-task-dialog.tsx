'use client';

import { useState } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/Input';
import { Task, TaskStatus, TaskPriority } from '@/lib/dummy-data';

interface CreateTaskDialogProps {
  open: boolean;
  onClose: () => void;
  onCreateTask: (task: Task) => void;
}

const selectClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500';

export function CreateTaskDialog({ open, onClose, onCreateTask }: CreateTaskDialogProps) {
  const [title, setTitle]             = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus]           = useState<TaskStatus>('TODO');
  const [priority, setPriority]       = useState<TaskPriority>('NONE');
  const [titleError, setTitleError]   = useState('');

  function handleClose() {
    setTitle('');
    setDescription('');
    setStatus('TODO');
    setPriority('NONE');
    setTitleError('');
    onClose();
  }

  function handleSubmit() {
    if (!title.trim()) {
      setTitleError('Title is required');
      return;
    }

    onCreateTask({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      dueDate: '',
      projectId: '',
      assigneeId: '',
    });

    handleClose();
  }

  return (
    <Dialog open={open} onClose={handleClose} title="Create Task">
      <div className="flex flex-col gap-4">
        {/* Title */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Title <span className="text-rose-500">*</span></label>
          <Input
            value={title}
            onChange={(e) => { setTitle(e.target.value); setTitleError(''); }}
            placeholder="Task title"
          />
          {titleError && <p className="text-xs text-rose-500">{titleError}</p>}
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
            rows={3}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Status */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)} className={selectClass}>
            <option value="BACKLOG">Backlog</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="IN_REVIEW">In Review</option>
            <option value="DONE">Done</option>
          </select>
        </div>

        {/* Priority */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)} className={selectClass}>
            <option value="NONE">None</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-1">
          <button
            onClick={handleClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            Create
          </button>
        </div>
      </div>
    </Dialog>
  );
}
