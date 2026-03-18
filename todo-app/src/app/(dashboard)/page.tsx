import {
  FolderKanban,
  CheckSquare,
  Clock,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { dashboardStats, projects, currentUser } from '@/src/lib/dummy-data';

const statCards = [
  {
    label: 'Total Projects',
    value: dashboardStats.totalProjects,
    icon: FolderKanban,
    color: 'text-indigo-600',
    bg:    'bg-indigo-50',
    warn:  false,
  },
  {
    label: 'Total Tasks',
    value: dashboardStats.totalTasks,
    icon: CheckSquare,
    color: 'text-slate-600',
    bg:    'bg-slate-100',
    warn:  false,
  },
  {
    label: 'Due Soon',
    value: dashboardStats.dueSoon,
    icon: Clock,
    color: dashboardStats.dueSoon > 0 ? 'text-amber-600' : 'text-slate-600',
    bg:    dashboardStats.dueSoon > 0 ? 'bg-amber-50'   : 'bg-slate-100',
    warn:  dashboardStats.dueSoon > 0,
  },
  {
    label: 'Overdue',
    value: dashboardStats.overdue,
    icon: AlertTriangle,
    color: dashboardStats.overdue > 0 ? 'text-rose-600' : 'text-slate-600',
    bg:    dashboardStats.overdue > 0 ? 'bg-rose-50'    : 'bg-slate-100',
    warn:  dashboardStats.overdue > 0,
  },
  {
    label: 'Done This Week',
    value: dashboardStats.completedThisWeek,
    icon: TrendingUp,
    color: 'text-emerald-600',
    bg:    'bg-emerald-50',
    warn:  false,
  },
];

export default function DashboardHomePage() {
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
            <Card
              key={project.id}
              variant="default"
              padding="md"
              onClick={() => {}}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: project.color }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {project.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
