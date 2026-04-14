'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateLevel, addXp } from './gamification';

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: 'epargne' | 'investissement' | 'patrimoine' | 'retraite';
  completed: boolean;
}

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'investment' | 'crypto' | 'real_estate';
  balance: number;
  institution: string;
}

export interface UserStats {
  xp: number;
  level: number;
  achievements: string[];
  streak: number;
  lastLogin: string;
}

interface FinanceStore {
  // User
  stats: UserStats;
  addXpAction: (action: string) => void;
  unlockAchievement: (id: string) => void;
  
  // Accounts
  accounts: Account[];
  setAccounts: (accounts: Account[]) => void;
  updateAccountBalance: (id: string, balance: number) => void;
  
  // Goals
  goals: Goal[];
  addGoal: (goal: Goal) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  completeGoal: (id: string) => void;
  
  // Computed
  netWorth: () => number;
  totalSavings: () => number;
  totalInvestments: () => number;
}

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set, get) => ({
      stats: {
        xp: 0,
        level: 1,
        achievements: [],
        streak: 0,
        lastLogin: new Date().toISOString(),
      },
      
      addXpAction: (action) => set((state) => {
        const xpGained = addXp(action);
        const newXp = state.stats.xp + xpGained;
        const { level, title } = calculateLevel(newXp);
        return {
          stats: { ...state.stats, xp: newXp, level },
        };
      }),
      
      unlockAchievement: (id) => set((state) => {
        if (state.stats.achievements.includes(id)) return state;
        const achievement = ACHIEVEMENTS.find(a => a.id === id);
        const newXp = state.stats.xp + (achievement?.xp || 0);
        const { level } = calculateLevel(newXp);
        return {
          stats: {
            ...state.stats,
            xp: newXp,
            level,
            achievements: [...state.stats.achievements, id],
          },
        };
      }),
      
      accounts: [],
      
      setAccounts: (accounts) => set({ accounts }),
      
      updateAccountBalance: (id, balance) => set((state) => ({
        accounts: state.accounts.map(acc =>
          acc.id === id ? { ...acc, balance } : acc
        ),
      })),
      
      goals: [],
      
      addGoal: (goal) => set((state) => ({
        goals: [...state.goals, goal],
      })),
      
      updateGoal: (id, updates) => set((state) => ({
        goals: state.goals.map(goal =>
          goal.id === id ? { ...goal, ...updates } : goal
        ),
      })),
      
      completeGoal: (id) => set((state) => ({
        goals: state.goals.map(goal =>
          goal.id === id ? { ...goal, completed: true } : goal
        ),
      })),
      
      netWorth: () => {
        const accounts = get().accounts;
        return accounts.reduce((sum, acc) => sum + acc.balance, 0);
      },
      
      totalSavings: () => {
        const accounts = get().accounts;
        return accounts
          .filter(acc => acc.type === 'savings')
          .reduce((sum, acc) => sum + acc.balance, 0);
      },
      
      totalInvestments: () => {
        const accounts = get().accounts;
        return accounts
          .filter(acc => acc.type === 'investment' || acc.type === 'crypto')
          .reduce((sum, acc) => sum + acc.balance, 0);
      },
    }),
    {
      name: 'jazak-finance-storage',
    }
  )
);
