export interface Stand {
  id: number;
  name: string;
  jurusan: string;
  description: string;
  category: string;
}

export type VoteType = 'public' | 'pkwu' | 'culinary';

export interface VoteRecord {
  id: string;
  standId: number;
  type: VoteType;
  score?: number; // 1-100 for teachers
  timestamp: number;
}

export interface StandStats {
  stand: Stand;
  publicVotes: number;
  pkwuScoreTotal: number;
  pkwuVoteCount: number;
  culinaryScoreTotal: number;
  culinaryVoteCount: number;
}