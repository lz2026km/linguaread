export interface Goal {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'custom';
  category: 'speaking' | 'listening' | 'reading' | 'writing' | 'vocabulary' | 'grammar' | 'streak';
  target: number;
  current: number;
  unit: string;
  startDate: string;
  endDate?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const STORAGE_KEY = 'linguaread-goals';

const defaultGoals: Goal[] = [
  {
    id: 'goal-1',
    title: 'Daily Practice',
    description: 'Practice English for 15 minutes every day',
    type: 'daily',
    category: 'streak',
    target: 15,
    current: 0,
    unit: 'minutes',
    startDate: new Date().toISOString().split('T')[0],
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'goal-2',
    title: 'Learn 10 New Words',
    description: 'Add 10 new vocabulary words to your dictionary',
    type: 'daily',
    category: 'vocabulary',
    target: 10,
    current: 0,
    unit: 'words',
    startDate: new Date().toISOString().split('T')[0],
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'goal-3',
    title: 'Complete 3 Lessons',
    description: 'Finish 3 lessons this week',
    type: 'weekly',
    category: 'speaking',
    target: 3,
    current: 0,
    unit: 'lessons',
    startDate: new Date().toISOString().split('T')[0],
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function getGoals(): Goal[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultGoals));
    return defaultGoals;
  } catch (error) {
    console.error('[goalService] Could not read saved goals; using defaults:', error);
    return defaultGoals;
  }
}

export function createGoal(goal: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>): Goal {
  const newGoal: Goal = {
    ...goal,
    id: `goal-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const goals = getGoals();
  goals.push(newGoal);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  return newGoal;
}

export function updateGoal(id: string, updates: Partial<Goal>): Goal | null {
  const goals = getGoals();
  const index = goals.findIndex(g => g.id === id);
  if (index === -1) return null;

  goals[index] = { ...goals[index], ...updates, updatedAt: new Date() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  return goals[index];
}

export function deleteGoal(id: string): boolean {
  const goals = getGoals();
  const filtered = goals.filter(g => g.id !== id);
  if (filtered.length === goals.length) return false;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

export function incrementGoalProgress(id: string, amount: number = 1): Goal | null {
  const goals = getGoals();
  const goal = goals.find(g => g.id === id);
  if (!goal) return null;

  goal.current = Math.min(goal.current + amount, goal.target);
  goal.completed = goal.current >= goal.target;
  goal.updatedAt = new Date();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  return goal;
}

export function resetDailyGoals(): void {
  const goals = getGoals();
  const today = new Date().toISOString().split('T')[0];
  goals.forEach(goal => {
    if (goal.type === 'daily') {
      goal.current = 0;
      goal.completed = false;
      goal.startDate = today;
    }
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
}

export function getGoalsByType(type: Goal['type']): Goal[] {
  return getGoals().filter(g => g.type === type);
}

export function getGoalsByCategory(category: Goal['category']): Goal[] {
  return getGoals().filter(g => g.category === category);
}

export function getCompletionRate(): number {
  const goals = getGoals();
  if (goals.length === 0) return 0;
  const completed = goals.filter(g => g.completed).length;
  return Math.round((completed / goals.length) * 100);
}
