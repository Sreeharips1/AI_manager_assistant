import { Project, Task, Employee, User } from '@/types/project';

export const mockUsers: User[] = [
  { id: 'user-1', name: 'Alex Johnson', email: 'manager@demo.com', username: 'manager', role: 'manager' },
  { id: 'user-2', name: 'Sarah Chen', email: 'sarah@demo.com', username: 'sarah', role: 'employee' },
  { id: 'user-3', name: 'Marcus Rivera', email: 'marcus@demo.com', username: 'marcus', role: 'employee' },
  { id: 'user-4', name: 'Aisha Patel', email: 'aisha@demo.com', username: 'aisha', role: 'employee' },
  { id: 'user-5', name: "James O'Brien", email: 'james@demo.com', username: 'james', role: 'employee' },
];

export const mockEmployees: Employee[] = [
  { id: 'emp-1', name: 'Sarah Chen' },
  { id: 'emp-2', name: 'Marcus Rivera' },
  { id: 'emp-3', name: 'Aisha Patel' },
  { id: 'emp-4', name: "James O'Brien" },
];

export const mockProjects: Project[] = [
  { id: 'proj-1', title: 'E-Commerce Platform Redesign', createdAt: '2026-03-20' },
  { id: 'proj-2', title: 'Mobile App MVP', createdAt: '2026-03-22' },
];

export const mockTasks: Task[] = [
  {
    id: 'task-1',
    projectId: 'proj-1',
    title: 'Design System Setup',
    description: 'Create design tokens, color palette, and typography scale',
    assignedTo: 'Sarah Chen',
    status: 'completed',
    progress: 100,
    aiReason: 'Assigned based on design expertise and lowest workload',
  },
  {
    id: 'task-2',
    projectId: 'proj-1',
    title: 'Product Listing Page',
    description: 'Build responsive product grid with filtering and sorting',
    assignedTo: 'Marcus Rivera',
    status: 'in-progress',
    progress: 65,
    aiReason: 'Assigned based on frontend experience',
  },
  {
    id: 'task-3',
    projectId: 'proj-1',
    title: 'Checkout Flow',
    description: 'Implement multi-step checkout with payment integration',
    assignedTo: 'Aisha Patel',
    status: 'assigned',
    progress: 0,
    aiReason: 'Assigned based on payment integration experience',
  },
  {
    id: 'task-4',
    projectId: 'proj-1',
    title: 'Search Functionality',
    description: 'Add full-text search with autocomplete suggestions',
    assignedTo: "James O'Brien",
    status: 'rejected',
    progress: 0,
    rejectionReason: 'Currently overloaded with other project deadlines',
    aiReason: 'Assigned based on backend search experience',
  },
  {
    id: 'task-5',
    projectId: 'proj-2',
    title: 'User Authentication',
    description: 'Implement login, signup, and password reset flows',
    assignedTo: 'Sarah Chen',
    status: 'in-progress',
    progress: 40,
    aiReason: 'Assigned based on security expertise',
  },
];
