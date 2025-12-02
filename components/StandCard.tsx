import React, { useState } from 'react';
import { Stand, VoteType } from '../types';
import { JURUSAN_COLORS } from '../constants';
import { Star, ThumbsUp, ChefHat, Megaphone, Loader2 } from 'lucide-react';
import { submitVote } from '../services/voteService';

interface Props {
  stand: Stand;
  userRole: VoteType;
  onVoteComplete: () => void;
}

export const StandCard: React.FC<Props> = ({ stand, userRole, onVoteComplete }) => {
  const [hasVoted, setHasVoted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [score, setScore] = useState<string>(''); // For numeric input

  const handlePublicVote = async () => {
    try {
      setIsSubmitting(true);
      await submitVote(stand.id, 'public');
      setHasVoted(true);
      setTimeout(() => {
        onVoteComplete();
        setHasVoted(false);
      }, 1000);
    } catch (error) {
      alert('Gagal mengirim vote. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTeacherVote = async (e: React.FormEvent) => {
    e.preventDefault();
    const numScore = parseInt(score);
    if (isNaN(numScore) || numScore < 0 || numScore > 100) return;
    
    try {
      setIsSubmitting(true);
      await submitVote(stand.id, userRole, numScore);
      setScore('');
      setHasVoted(true);
      setTimeout(() => {
        onVoteComplete();
        setHasVoted(false);
      }, 1000);
    } catch (error) {
      alert('Gagal mengirim penilaian. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const badgeClass = JURUSAN_COLORS[stand.category] || "bg-gray-100 text-gray-800";

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col h-full">
      <div className={`h-2 w-full ${stand.category === 'AKL' ? 'bg-blue-500' : stand.category === 'MPLB' ? 'bg-purple-500' : stand.category === 'PPLG' ? 'bg-indigo-500' : stand.category === 'TJKT' ? 'bg-cyan-500' : stand.category === 'KLN' ? 'bg-orange-500' : stand.category === 'KDS' ? 'bg-pink-500' : 'bg-yellow-500'}`}></div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${badgeClass}`}>
            {stand.category}
          </span>
          <span className="text-slate-400 text-xs">#{stand.id}</span>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-1">{stand.name}</h3>
        <p className="text-sm text-slate-500 font-medium mb-4">{stand.jurusan}</p>
        <p className="text-slate-600 text-sm mb-6 flex-1">{stand.description}</p>

        <div className="mt-auto pt-4 border-t border-slate-100">
          {hasVoted ? (
            <div className="w-full py-2 bg-green-100 text-green-700 text-center rounded-lg font-medium animate-pulse">
              Terima Kasih!
            </div>
          ) : (
            <>
              {userRole === 'public' && (
                <button
                  onClick={handlePublicVote}
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 disabled:bg-blue-300 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
                >
                  {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <ThumbsUp size={18} />}
                  {isSubmitting ? 'Mengirim...' : 'Vote Stand Terbaik'}
                </button>
              )}

              {userRole === 'pkwu' && (
                <form onSubmit={handleTeacherVote} className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Nilai (0-100)"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    disabled={isSubmitting}
                    className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-secondary focus:border-secondary outline-none disabled:bg-slate-50"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-secondary hover:bg-yellow-600 disabled:bg-yellow-300 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-1"
                  >
                    {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Megaphone size={18} />}
                    <span className="text-sm font-bold">Nilai</span>
                  </button>
                </form>
              )}

              {userRole === 'culinary' && (
                <form onSubmit={handleTeacherVote} className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Nilai Rasa (0-100)"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    disabled={isSubmitting}
                    className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none disabled:bg-slate-50"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-accent hover:bg-emerald-600 disabled:bg-emerald-300 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-1"
                  >
                    {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <ChefHat size={18} />}
                    <span className="text-sm font-bold">Nilai</span>
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};