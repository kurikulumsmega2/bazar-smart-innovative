import React, { useEffect, useState } from 'react';
import { StandStats } from '../types';
import { getStats } from '../services/voteService';
import { generateBazarAnalysis } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Bot, RefreshCw, Trophy, Utensils, Megaphone, Loader2 } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<StandStats[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    loadStats();
    // Auto refresh every 15 seconds to avoid hitting rate limits too hard
    const interval = setInterval(loadStats, 15000);
    return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    // Only show loading spinner on first load, not on background refreshes
    if (stats.length === 0) setLoadingStats(true);
    
    try {
      const data = await getStats();
      // Sort logic: Sort by public votes desc for display
      setStats(data.sort((a, b) => b.publicVotes - a.publicVotes));
    } catch (error) {
      console.error("Failed to load stats", error);
    } finally {
      setLoadingStats(false);
    }
  };

  const handleAskAi = async () => {
    setLoadingAi(true);
    const analysis = await generateBazarAnalysis(stats);
    setAiAnalysis(analysis);
    setLoadingAi(false);
  };

  const chartData = stats.map(s => ({
    name: s.stand.name,
    "Vote Umum": s.publicVotes,
    "Nilai PKWU (Avg)": s.pkwuVoteCount > 0 ? Math.round(s.pkwuScoreTotal / s.pkwuVoteCount) : 0,
    "Nilai Rasa (Avg)": s.culinaryVoteCount > 0 ? Math.round(s.culinaryScoreTotal / s.culinaryVoteCount) : 0,
  }));

  // Top Performers Calculation
  const topPublic = [...stats].sort((a, b) => b.publicVotes - a.publicVotes)[0];
  const topPkwu = [...stats].sort((a, b) => {
    const avgA = a.pkwuVoteCount > 0 ? a.pkwuScoreTotal / a.pkwuVoteCount : 0;
    const avgB = b.pkwuVoteCount > 0 ? b.pkwuScoreTotal / b.pkwuVoteCount : 0;
    return avgB - avgA;
  })[0];
  const topCulinary = [...stats].sort((a, b) => {
    const avgA = a.culinaryVoteCount > 0 ? a.culinaryScoreTotal / a.culinaryVoteCount : 0;
    const avgB = b.culinaryVoteCount > 0 ? b.culinaryScoreTotal / b.culinaryVoteCount : 0;
    return avgB - avgA;
  })[0];

  if (loadingStats && stats.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-400">
        <Loader2 className="animate-spin mb-2" size={32} />
        <p>Memuat data statistik...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Live Result Dashboard</h2>
        <button 
          onClick={loadStats} 
          disabled={loadingStats}
          className="flex items-center gap-2 text-sm text-primary hover:text-blue-700 font-medium bg-blue-50 px-3 py-1 rounded-full transition-colors disabled:opacity-50"
        >
          {loadingStats ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
          Refresh Data
        </button>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
          <Trophy className="absolute top-4 right-4 text-blue-400 opacity-30" size={64} />
          <h3 className="text-blue-100 font-medium mb-1">Terfavorit (Umum)</h3>
          <p className="text-3xl font-bold">{topPublic?.stand.name || "-"}</p>
          <p className="text-sm opacity-80 mt-2">{topPublic?.publicVotes || 0} Votes</p>
        </div>
        
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
          <Megaphone className="absolute top-4 right-4 text-yellow-300 opacity-30" size={64} />
          <h3 className="text-yellow-100 font-medium mb-1">Konten Terbaik (PKWU)</h3>
          <p className="text-3xl font-bold">{topPkwu?.stand.name || "-"}</p>
          <p className="text-sm opacity-80 mt-2">
            Avg Score: {topPkwu?.pkwuVoteCount > 0 ? (topPkwu.pkwuScoreTotal / topPkwu.pkwuVoteCount).toFixed(1) : "0"}
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
          <Utensils className="absolute top-4 right-4 text-emerald-300 opacity-30" size={64} />
          <h3 className="text-emerald-100 font-medium mb-1">Rasa Terbaik (Kuliner)</h3>
          <p className="text-3xl font-bold">{topCulinary?.stand.name || "-"}</p>
          <p className="text-sm opacity-80 mt-2">
             Avg Score: {topCulinary?.culinaryVoteCount > 0 ? (topCulinary.culinaryScoreTotal / topCulinary.culinaryVoteCount).toFixed(1) : "0"}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold mb-6 text-slate-700">Grafik Perolehan Suara & Nilai</h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} interval={0} angle={-45} textAnchor="end" height={60} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="Vote Umum" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Nilai PKWU (Avg)" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Nilai Rasa (Avg)" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Analysis Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-8 shadow-xl text-white">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-indigo-500 rounded-lg bg-opacity-20">
            <Bot size={32} className="text-indigo-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Smart Analysis Assistant</h3>
            <p className="text-slate-400 text-sm">Dapatkan insight Bazar Smart menggunakan AI</p>
          </div>
          <div className="ml-auto">
             <button
              onClick={handleAskAi}
              disabled={loadingAi}
              className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${loadingAi ? 'bg-slate-700 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/30'}`}
            >
              {loadingAi ? <Loader2 size={16} className="animate-spin" /> : null}
              {loadingAi ? 'Menganalisis...' : 'Analisis Data Bazar'}
            </button>
          </div>
        </div>

        {aiAnalysis ? (
           <div className="prose prose-invert max-w-none">
             <div className="whitespace-pre-line text-slate-200 leading-relaxed bg-slate-800/50 p-6 rounded-lg border border-slate-700/50">
               {aiAnalysis}
             </div>
           </div>
        ) : (
          <div className="text-center py-8 text-slate-500 text-sm italic">
            Klik tombol di atas untuk meminta AI memberikan ulasan tentang jalannya Bazar Gembira.
          </div>
        )}
      </div>
    </div>
  );
};