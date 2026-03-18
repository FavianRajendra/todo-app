// ── Types ──────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
}

export interface Project {
  id: string;
  name: string;
  color: string;
  description: string;
}

export type TaskStatus   = 'BACKLOG' | 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE';
export type TaskPriority = 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW' | 'NONE';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  projectId: string;
  assigneeId: string;
}

export interface DashboardStats {
  totalProjects: number;
  totalTasks: number;
  dueSoon: number;
  overdue: number;
  completedThisWeek: number;
}

// ── Current user ───────────────────────────────────────────────────────────

export const currentUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  avatarUrl: null,
};

// ── Users ──────────────────────────────────────────────────────────────────

export const users: User[] = [
  { id: '1', name: 'John Doe',      email: 'john@example.com',    avatarUrl: null },
  { id: '2', name: 'Jane Smith',    email: 'jane@example.com',    avatarUrl: null },
  { id: '3', name: 'Bob Wilson',    email: 'bob@example.com',     avatarUrl: null },
  { id: '4', name: 'Alice Chen',    email: 'alice@example.com',   avatarUrl: null },
  { id: '5', name: 'Charlie Brown', email: 'charlie@example.com', avatarUrl: null },
];

// ── Projects ───────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Website Redesign',
    color: '#6366f1',
    description: 'Redesign the company website with modern UI',
  },
  {
    id: 'p2',
    name: 'Mobile App',
    color: '#22c55e',
    description: 'Build the mobile application for iOS and Android',
  },
  {
    id: 'p3',
    name: 'Marketing Campaign',
    color: '#f59e0b',
    description: 'Q2 marketing campaign planning and execution',
  },
  {
    id: 'p4',
    name: 'API Integration',
    color: '#ef4444',
    description: 'Third-party API integrations and documentation',
  },
];

// ── Tasks ──────────────────────────────────────────────────────────────────

export const tasks: Task[] = [
  // BACKLOG (2)
  {
    id: 't1',
    title: 'Design homepage mockup',
    description: 'Create high-fidelity mockups for the new homepage layout in Figma.',
    status: 'BACKLOG',
    priority: 'HIGH',
    dueDate: '2026-04-10',
    projectId: 'p1',
    assigneeId: '4',
  },
  {
    id: 't2',
    title: 'Research push notification libraries',
    description: 'Evaluate FCM, OneSignal, and Expo Notifications for the mobile app.',
    status: 'BACKLOG',
    priority: 'LOW',
    dueDate: '2026-04-18',
    projectId: 'p2',
    assigneeId: '3',
  },

  // TODO (3)
  {
    id: 't3',
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment to staging.',
    status: 'TODO',
    priority: 'HIGH',
    dueDate: '2026-03-28',
    projectId: 'p4',
    assigneeId: '1',
  },
  {
    id: 't4',
    title: 'Write campaign brief',
    description: 'Draft the Q2 marketing campaign brief including goals, audience, and budget.',
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: '2026-03-25',
    projectId: 'p3',
    assigneeId: '2',
  },
  {
    id: 't5',
    title: 'Define mobile app navigation structure',
    description: 'Map out all screens, tab bars, and stack navigators for the app.',
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: '2026-03-30',
    projectId: 'p2',
    assigneeId: '5',
  },

  // IN_PROGRESS (3)
  {
    id: 't6',
    title: 'Implement OAuth2 login',
    description: 'Integrate Google and GitHub OAuth2 flows using the auth provider SDK.',
    status: 'IN_PROGRESS',
    priority: 'URGENT',
    dueDate: '2026-03-20',
    projectId: 'p4',
    assigneeId: '1',
  },
  {
    id: 't7',
    title: 'Redesign navigation bar',
    description: 'Update the top nav with new brand colours, dropdown menus, and mobile breakpoints.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    dueDate: '2026-03-22',
    projectId: 'p1',
    assigneeId: '4',
  },
  {
    id: 't8',
    title: 'Create social media assets',
    description: 'Design banner images and post templates for LinkedIn, Twitter, and Instagram.',
    status: 'IN_PROGRESS',
    priority: 'MEDIUM',
    dueDate: '2026-03-26',
    projectId: 'p3',
    assigneeId: '2',
  },

  // IN_REVIEW (2)
  {
    id: 't9',
    title: 'Write API documentation',
    description: 'Document all REST endpoints using OpenAPI 3.0 spec and publish to Swagger UI.',
    status: 'IN_REVIEW',
    priority: 'HIGH',
    dueDate: '2026-03-19',
    projectId: 'p4',
    assigneeId: '3',
  },
  {
    id: 't10',
    title: 'User authentication screen',
    description: 'Build login, register, and forgot-password screens with form validation.',
    status: 'IN_REVIEW',
    priority: 'URGENT',
    dueDate: '2026-03-18',
    projectId: 'p2',
    assigneeId: '5',
  },

  // DONE (2)
  {
    id: 't11',
    title: 'Set up project repository',
    description: 'Initialise monorepo with pnpm workspaces, ESLint, Prettier, and Husky hooks.',
    status: 'DONE',
    priority: 'MEDIUM',
    dueDate: '2026-03-10',
    projectId: 'p1',
    assigneeId: '1',
  },
  {
    id: 't12',
    title: 'Stakeholder kick-off meeting',
    description: 'Align on Q2 campaign objectives, KPIs, and delivery timeline with all stakeholders.',
    status: 'DONE',
    priority: 'HIGH',
    dueDate: '2026-03-12',
    projectId: 'p3',
    assigneeId: '2',
  },
];

// ── Dashboard stats ────────────────────────────────────────────────────────

export const dashboardStats: DashboardStats = {
  totalProjects: 4,
  totalTasks: 12,
  dueSoon: 3,
  overdue: 1,
  completedThisWeek: 2,
};
