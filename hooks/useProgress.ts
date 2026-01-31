
import { useState, useEffect } from 'react';

export interface ProgressState {
  xp: number;
  level: number;
  unlockedWorlds: string[];
}

const DEFAULT_STATE: ProgressState = {
  xp: 0,
  level: 1,
  unlockedWorlds: ['sorting']
};

export const useProgress = () => {
  const [progress, setProgress] = useState<ProgressState>(() => {
    const saved = localStorage.getItem('algoquest_progress');
    return saved ? JSON.parse(saved) : DEFAULT_STATE;
  });

  useEffect(() => {
    localStorage.setItem('algoquest_progress', JSON.stringify(progress));
  }, [progress]);

  const addXP = (amount: number) => {
    setProgress(prev => {
      const newXP = prev.xp + amount;
      // Simple leveling curve: Level up every 500 XP
      const newLevel = Math.floor(newXP / 500) + 1;
      return { ...prev, xp: newXP, level: newLevel };
    });
  };

  const unlockWorld = (worldId: string) => {
    setProgress(prev => {
      if (prev.unlockedWorlds.includes(worldId)) return prev;
      return { ...prev, unlockedWorlds: [...prev.unlockedWorlds, worldId] };
    });
  };

  return { progress, addXP, unlockWorld };
};
