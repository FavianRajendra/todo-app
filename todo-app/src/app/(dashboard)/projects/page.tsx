import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/button';
import { projects } from '@/src/lib/dummy-data';

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
          <p className="mt-1 text-sm text-slate-500">
            {projects.length} project{projects.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <Button variant="primary" size="md">
          New Project
        </Button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map(project => (
          <Link key={project.id} href={`/projects/${project.id}`} className="group block">
            <Card variant="default" padding="none" className="overflow-hidden h-full transition-shadow group-hover:shadow-md group-hover:-translate-y-0.5">
              {/* Colored top bar */}
              <div className="h-2 w-full" style={{ backgroundColor: project.color }} />

              <div className="p-5 flex flex-col gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{project.name}</p>
                  <p className="mt-1 text-sm text-slate-500 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: project.color }}
                  />
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 group-hover:text-indigo-600 transition-colors">
                    View
                    <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
