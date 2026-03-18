'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { projects } from '@/src/lib/dummy-data';
import { Button } from '@/src/components/ui/button';

export default function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = React.use(params);
  const project = projects.find(p => p.id === projectId);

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
    <div className="space-y-8">
      {/* Back link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft size={14} />
        All Projects
      </Link>

      {/* Project header */}
      <div className="flex items-start gap-4">
        <div
          className="h-8 w-8 rounded-lg flex-shrink-0 mt-0.5"
          style={{ backgroundColor: project.color }}
        />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{project.name}</h1>
          <p className="mt-1 text-sm text-slate-500">{project.description}</p>
        </div>
      </div>

      {/* Placeholder */}
      <div className="flex flex-col items-center justify-center py-20 rounded-2xl border-2 border-dashed border-slate-200 text-center">
        <p className="text-base font-semibold text-slate-700">
          Task views will be built in Module 5!
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Check back soon for the full task board for{' '}
          <span className="font-medium">{project.name}</span>.
        </p>
      </div>
    </div>
  );
}
