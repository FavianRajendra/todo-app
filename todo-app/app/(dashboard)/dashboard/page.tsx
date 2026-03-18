import {
  FolderKanban,
  CheckSquare,
  Clock,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { dashboardStats, projects, currentUser } from '@/src/lib/dummy-data';

const statCards = [
  {
    label: 'Total Projects',
    value: dashboardStats.totalProjects,
    icon: FolderKanban,
    color: 'text-indigo-600',
    bg:    'bg-indigo-50',
  },
  {
    label: 'Total Tasks',
    value: dashboardStats.totalTasks,
    icon: CheckSquare,
    color: 'text-slate-600',
    bg:    'bg-slate-100',
  },
  {
    label: 'Due Soon',
    value: dashboardStats.dueSoon,
    icon: Clock,
    color: dashboardStats.dueSoon > 0 ? 'text-amber-600' : 'text-slate-600',
    bg:    dashboardStats.dueSoon > 0 ? 'bg-amber-50'    : 'bg-slate-100',
  },
  {
    label: 'Overdue',
    value: dashboardStats.overdue,
    icon: AlertTriangle,
    color: dashboardStats.overdue > 0 ? 'text-rose-600' : 'text-slate-600',
    bg:    dashboardStats.overdue > 0 ? 'bg-rose-50'     : 'bg-slate-100',
  },
  {
    label: 'Done This Week',
    value: dashboardStats.completedThisWeek,
    icon: TrendingUp,
    color: 'text-emerald-600',
    bg:    'bg-emerald-50',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {currentUser.name}!
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Here&apos;s what&apos;s happening across your projects today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} variant="default" padding="md">
            <div className={`inline-flex p-2 rounded-lg ${bg} mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <p className="text-2xl font-bold text-slate-900 leading-none">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{label}</p>
          </Card>
        ))}
      </div>

      {/* Recent projects */}
      <div>
        <h2 className="text-base font-semibold text-slate-900 mb-4">Recent Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map(project => (
            <Link key={project.id} href={`/projects/${project.id}`} className="group block">
              <Card variant="default" padding="none" className="overflow-hidden h-full group-hover:shadow-md group-hover:-translate-y-0.5 transition-all">
                <div className="h-2 w-full" style={{ backgroundColor: project.color }} />
                <div className="p-4 flex flex-col gap-3">
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{project.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">{project.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 group-hover:text-indigo-600 transition-colors">
                    View <ArrowRight size={11} />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
