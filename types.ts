
export interface World {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  isLocked: boolean;
}

export interface ProgressState {
  xp: number;
  level: number;
  completedWorlds: string[];
  lastPuzzleMoves: number;
  algoMoves: number;
}
