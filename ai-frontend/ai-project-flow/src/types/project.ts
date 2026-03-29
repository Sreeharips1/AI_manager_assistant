export type TaskStatus = 'assigned' | 'in-progress' | 'completed' | 'rejected';
export type UserRole = 'manager' | 'employee';

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  role: UserRole;
}

export interface Project {
  id: string;
  title: string;
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assignedTo: string;
  status: TaskStatus;
  progress: number;
  rejectionReason?: string;
  aiReason?: string;
}

export interface Employee {
  id: string;
  name: string;
}

export type WorkflowStep = 'requirement' | 'generation' | 'assignment' | 'in-progress' | 'completed';
