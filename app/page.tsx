'use client';

import { useFinanceStore } from '@/lib/store';
import { calculateLevel } from '@/lib/gamification';
import { TrendingUp, Wallet, Target, Trophy, ChevronRight, Plus, PiggyBank, Landmark, Bitcoin, Building2 } from 'lucide-react';

const ACCOUNT_ICONS: Record<string, React.ReactNode> = {
  checking: <Landmark className="w-5 h-5" />,
  savings: <PiggyBank className="w-5 h-5" />,
  investment: <TrendingUp className="w-5 h-5" />,
  crypto: <Bitcoin className="w-5 h-5" />,
  real_estate: <Building2 className="w-5 h-5" />,
};

export default function Dashboard() {
  const { stats, accounts, goals, netWorth, totalSavings, totalInvestments } = useFinanceStore();
  const { level, title, progress, nextLevelXp } = calculateLevel(stats.xp);
  const totalNetWorth = netWorth();
  const savings = totalSavings();
  const investments = totalInvestments();

  return (
    <div className="min-h-screen p-6 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Jazak Finance
          </h1>
          <p className="text-gray-400 text-sm">Ton tableau de bord financier</p>
        </div>
        <div className="level-badge px-4 py-2 rounded-full text-white font-bold">
          Niveau {level} • {title}
        </div>
      </header>

      {/* XP Progress */}
      <div className="glass-card p-4 glow-primary">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-300">Prochain niveau</span>
          <span className="text-sm text-gray-400">{stats.xp} / {nextLevelXp} XP</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full xp-bar rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Net Worth Card */}
      <div className="glass-card p-6 glow-accent">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-cyan-500/20 rounded-xl">
            <Wallet className="w-8 h-8 text-cyan-400" />
          </div>
          <div>
            <p className="text-gray-400 text-sm">Patrimoine net</p>
            <p className="text-4xl font-bold text-white">
              {totalNetWorth.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-800/50 rounded-xl">
            <p className="text-gray-400 text-xs mb-1">Épargne</p>
            <p className="text-xl font-bold text-green-400">
              {savings.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
            </p>
          </div>
          <div className="p-4 bg-gray-800/50 rounded-xl">
            <p className="text-gray-400 text-xs mb-1">Investissements</p>
            <p className="text-xl font-bold text-indigo-400">
              {investments.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
            </p>
          </div>
        </div>
      </div>

      {/* Accounts */}
      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Landmark className="w-5 h-5 text-indigo-400" />
            Comptes
          </h2>
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        {accounts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Wallet className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Aucun compte connecté</p>
            <button className="mt-4 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg text-white text-sm transition-colors">
              Connecter ma banque
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {accounts.map((account) => (
              <div
                key={account.id}
                className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                    {ACCOUNT_ICONS[account.type]}
                  </div>
                  <div>
                    <p className="font-medium">{account.name}</p>
                    <p className="text-xs text-gray-400">{account.institution}</p>
                  </div>
                </div>
                <p className="font-bold">
                  {account.balance.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Goals */}
      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Target className="w-5 h-5 text-cyan-400" />
            Objectifs
          </h2>
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        {goals.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Pas encore d&apos;objectifs</p>
            <button className="mt-4 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-white text-sm transition-colors">
              Créer un objectif
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {goals.map((goal) => (
              <div
                key={goal.id}
                className="p-4 bg-gray-800/50 rounded-xl"
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="font-medium">{goal.name}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    goal.completed ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
                  }`}>
                    {goal.completed ? '✓ Atteint' : 'En cours'}
                  </span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all"
                    style={{ width: `${Math.min(100, (goal.currentAmount / goal.targetAmount) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{goal.currentAmount.toLocaleString('fr-FR')} €</span>
                  <span>{goal.targetAmount.toLocaleString('fr-FR')} €</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Achievements */}
      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            Succès
          </h2>
          <span className="text-sm text-gray-400">{stats.achievements.length} / 10</span>
        </div>
        <div className="grid grid-cols-5 gap-3">
          {[1,2,3,4,5,6,7,8,9,10].map((i) => (
            <div
              key={i}
              className={`aspect-square rounded-xl flex items-center justify-center text-2xl ${
                stats.achievements.length >= i
                  ? 'bg-yellow-500/20 animate-pulse-glow'
                  : 'bg-gray-800/50 opacity-30'
              }`}
            >
              🔒
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
