
export type Priority = 'High' | 'Low';

export interface Task {
  id: string;
  title: string;
  urgency: Priority;
  importance: Priority;
  completed: boolean;
  scheduledTime?: string;
  date: string;
}

export interface Milestone {
  id: string;
  step: string;
  date: string;
}

export interface Goal {
  id: string;
  deadline: string;
  action: string;
  method: string;
  alignment: string;
  progressCriteria: string;
  lifeAreas: string[];
  resourcesNeeded: string[];
  motivation: string;
  outcome: string;
  milestones: Milestone[];
}

export interface DreamBoard {
  lifeGoals: string[];
  economics: string[];
  things: string[];
  personalDevelopment: string[];
  professional: string[];
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  profileImage?: string;
}

// Added MonthReflection interface to define the structure of monthly reviews
export interface MonthReflection {
  month: string;
  rating: number;
  mood: string;
  glance: string;
  highlights: string;
  different: string;
  challenges: string;
  improvements: {
    doMore: string;
    doLess: string;
  };
  nextMonth: {
    start: string;
    continue: string;
    stop: string;
  };
}

export interface AppState {
  user: AuthUser | null;
  dreams: DreamBoard;
  goals: Goal[];
  tasks: Task[];
  // Updated reflections type to use MonthReflection instead of any
  reflections: Record<string, MonthReflection>;
  journals: Record<string, string>;
  selectedDate: string;
  theme: 'light' | 'dark';
}

export type Tab = 'home' | 'dreams' | 'goals' | 'yearly' | 'weekly' | 'calendar' | 'daily' | 'reflection' | 'settings';