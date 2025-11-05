// Type definitions for Advanced Freelancers Portal

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'freelancer' | 'client' | 'admin';
  createdAt: Date;
}

export interface Freelancer extends User {
  role: 'freelancer';
  skills: string[];
  hourlyRate?: number;
  bio?: string;
  portfolio?: string[];
}

export interface Client extends User {
  role: 'client';
  company?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: number;
  deadline: Date;
  clientId: string;
  freelancerId?: string;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: Date;
}
