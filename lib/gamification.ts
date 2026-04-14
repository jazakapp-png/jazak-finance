// Gamification constants and helpers

export const XP_PER_LEVEL = {
  1: 0,
  2: 100,
  3: 250,
  4: 500,
  5: 1000,
  6: 2000,
  7: 3500,
  8: 5500,
  9: 8000,
  10: 12000,
  11: 17000,
  12: 23000,
  13: 30000,
  14: 40000,
  15: 55000,
};

export const ACHIEVEMENTS = [
  { id: 'first_connection', name: 'Premier pas', desc: 'Connecte ta première banque', xp: 50, icon: '🌟' },
  { id: 'diverse_portfolio', name: 'Diversification', desc: 'Investis dans 3 catégories différentes', xp: 100, icon: '🎨' },
  { id: 'goal_reached', name: 'Goalkeeper', desc: 'Atteins ton premier objectif', xp: 150, icon: '🎯' },
  { id: 'savings_streak_30', name: 'Épargnant', desc: '30 jours de suite avec des économies', xp: 200, icon: '💰' },
  { id: 'net_worth_10k', name: '5 chiffres', desc: 'Atteins 10 000€ de patrimoine net', xp: 300, icon: '📊' },
  { id: 'net_worth_50k', name: 'Investisseur', desc: 'Atteins 50 000€ de patrimoine net', xp: 500, icon: '🚀' },
  { id: 'net_worth_100k', name: 'Cent-k', desc: 'Atteins 100 000€ de patrimoine net', xp: 1000, icon: '💎' },
  { id: 'no_debt', name: 'Libre', desc: 'Plus de dettes à court terme', xp: 75, icon: '✨' },
  { id: 'emergency_fund', name: 'Coussin', desc: '3 mois d\'épargne de sécurité', xp: 100, icon: '🛡️' },
  { id: 'monthly_report', name: 'Rapporteur', desc: 'Consulte 3 rapports mensuels', xp: 50, icon: '📋' },
];

export const LEVEL_TITLES = [
  'Novice', 'Apprenti', 'Initié', 'Gestionnaire',
  'Expert', 'Maître', 'Champion', 'Légende', 'Visionnaire', 'Patriarche'
];

export function calculateLevel(xp: number): { level: number; title: string; progress: number; nextLevelXp: number } {
  let level = 1;
  
  for (const [lvl, requiredXp] of Object.entries(XP_PER_LEVEL)) {
    if (xp >= requiredXp) {
      level = parseInt(lvl);
    } else {
      const prevLevel = Math.max(1, level - 1);
      const prevXp = XP_PER_LEVEL[prevLevel as keyof typeof XP_PER_LEVEL] || 0;
      const currentXp = XP_PER_LEVEL[level as keyof typeof XP_PER_LEVEL] || 0;
      const progress = ((xp - prevXp) / (currentXp - prevXp)) * 100;
      const title = LEVEL_TITLES[level - 1] || LEVEL_TITLES[LEVEL_TITLES.length - 1];
      return { level, title, progress: Math.min(100, Math.max(0, progress)), nextLevelXp: currentXp };
    }
  }
  
  const title = LEVEL_TITLES[LEVEL_TITLES.length - 1];
  return { level, title, progress: 100, nextLevelXp: XP_PER_LEVEL[15] };
}

export function addXp(action: string): number {
  const XP_ACTIONS: Record<string, number> = {
    daily_login: 5,
    connect_bank: 50,
    add_goal: 25,
    goal_completed: 100,
    weekly_report: 20,
    portfolio_growth: 10,
  };
  return XP_ACTIONS[action] || 0;
}
