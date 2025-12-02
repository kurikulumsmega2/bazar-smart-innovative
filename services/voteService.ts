import { supabase } from '../lib/supabase';
import { VoteRecord, StandStats, VoteType } from '../types';
import { STANDS } from '../constants';

export const getVotes = async (): Promise<VoteRecord[]> => {
  const { data, error } = await supabase
    .from('votes')
    .select('*');

  if (error) {
    console.error('Error fetching votes:', error);
    return [];
  }

  // Map database columns (snake_case) to application types (camelCase)
  return (data || []).map((row: any) => ({
    id: row.id,
    standId: row.stand_id,
    type: row.type as VoteType,
    score: row.score,
    timestamp: new Date(row.created_at).getTime()
  }));
};

export const submitVote = async (standId: number, type: VoteType, score?: number) => {
  const { error } = await supabase
    .from('votes')
    .insert([
      {
        stand_id: standId,
        type: type,
        score: score,
        // created_at is handled by default now() in Postgres
      }
    ]);

  if (error) {
    console.error('Error submitting vote:', error);
    throw error;
  }
};

export const getStats = async (): Promise<StandStats[]> => {
  // Fetch all votes to aggregate locally
  // Note: For very large datasets, use a Database View or RPC in Supabase instead.
  const votes = await getVotes();
  
  return STANDS.map(stand => {
    const standVotes = votes.filter(v => v.standId === stand.id);
    
    // Public: Count
    const publicVotes = standVotes.filter(v => v.type === 'public').length;
    
    // PKWU: Average Score
    const pkwuVotes = standVotes.filter(v => v.type === 'pkwu');
    const pkwuScoreTotal = pkwuVotes.reduce((sum, v) => sum + (v.score || 0), 0);
    
    // Culinary: Average Score
    const culinaryVotes = standVotes.filter(v => v.type === 'culinary');
    const culinaryScoreTotal = culinaryVotes.reduce((sum, v) => sum + (v.score || 0), 0);

    return {
      stand,
      publicVotes,
      pkwuScoreTotal,
      pkwuVoteCount: pkwuVotes.length,
      culinaryScoreTotal,
      culinaryVoteCount: culinaryVotes.length
    };
  });
};

// Reset function removed as it requires admin privileges to delete DB rows
