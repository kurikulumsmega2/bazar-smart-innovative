import React, { useState } from 'react';
import { STANDS, APP_TITLE, APP_SLOGAN, LOGO_URL } from './constants';
import { StandCard } from './components/StandCard';
import { Dashboard } from './components/Dashboard';
import { VoteType } from './types';
import { LayoutGrid, Users, ChefHat, Megaphone, ChevronRight } from 'lucide-react';

type ViewState = 'home' | 'voting_public' | 'voting_pkwu' | 'voting_culinary' | 'dashboard';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [showNotification, setShowNotification] = useState(false);

  const handleVoteComplete = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="max-w-4xl mx-auto text-center py-12 animate-fade-in">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
               <div className="flex justify-center mb-8">
                <img 
                  src={LOGO_URL} 
                  alt="Logo SMK Negeri 1 Purbalingga" 
                  className="h-32 w-auto object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
                />
               </div>
               <h2 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight">{APP_TITLE}</h2>
               <p className="text-slate-500 mb-10 text-lg max-w-2xl mx-auto leading-relaxed italic font-medium">"{APP_SLOGAN}"</p>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                 <button 
                  onClick={() => setCurrentView('voting_public')}
                  className="group flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 text-left"
                 >
                   <div className="flex items-center gap-4">
                     <div className="p-3 bg-blue-100 rounded-xl group-hover:bg-blue-600 transition-colors">
                        <Users size={24} className="text-blue-600 group-hover:text-white transition-colors" />
                     </div>
                     <div>
                       <h3 className="font-bold text-slate-800 text-lg">Voting Umum</h3>
                       <p className="text-sm text-slate-400">Untuk Siswa & Pengunjung</p>
                     </div>
                   </div>
                   <ChevronRight className="text-slate-300 group-hover:text-blue-500" />
                 </button>

                 <button 
                  onClick={() => setCurrentView('dashboard')}
                   className="group flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-slate-800 hover:shadow-lg hover:shadow-slate-500/10 transition-all duration-300 text-left"
                 >
                   <div className="flex items-center gap-4">
                     <div className="p-3 bg-slate-100 rounded-xl group-hover:bg-slate-800 transition-colors">
                        <LayoutGrid size={24} className="text-slate-600 group-hover:text-white transition-colors" />
                     </div>
                     <div>
                       <h3 className="font-bold text-slate-800 text-lg">Dashboard</h3>
                       <p className="text-sm text-slate-400">Lihat Hasil & Analisis</p>
                     </div>
                   </div>
                    <ChevronRight className="text-slate-300 group-hover:text-slate-800" />
                 </button>
                 
                 <button 
                  onClick={() => setCurrentView('voting_pkwu')}
                   className="group flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 text-left"
                 >
                   <div className="flex items-center gap-4">
                     <div className="p-3 bg-yellow-100 rounded-xl group-hover:bg-yellow-500 transition-colors">
                        <Megaphone size={24} className="text-yellow-600 group-hover:text-white transition-colors" />
                     </div>
                     <div>
                       <h3 className="font-bold text-slate-800 text-lg">Guru PKWU</h3>
                       <p className="text-sm text-slate-400">Penilaian Konten & Display</p>
                     </div>
                   </div>
                   <ChevronRight className="text-slate-300 group-hover:text-yellow-500" />
                 </button>

                 <button 
                  onClick={() => setCurrentView('voting_culinary')}
                   className="group flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 text-left"
                 >
                   <div className="flex items-center gap-4">
                     <div className="p-3 bg-emerald-100 rounded-xl group-hover:bg-emerald-500 transition-colors">
                        <ChefHat size={24} className="text-emerald-600 group-hover:text-white transition-colors" />
                     </div>
                     <div>
                       <h3 className="font-bold text-slate-800 text-lg">Guru Kuliner</h3>
                       <p className="text-sm text-slate-400">Penilaian Rasa</p>
                     </div>
                   </div>
                   <ChevronRight className="text-slate-300 group-hover:text-emerald-500" />
                 </button>
               </div>
            </div>
          </div>
        );
      
      case 'dashboard':
        return <Dashboard />;

      default:
        // Voting Views
        let role: VoteType = 'public';
        let title = "Vote Stand Terbaik";
        let sub = "Pilih stand favoritmu berdasarkan pelayanan dan produk!";

        if (currentView === 'voting_pkwu') {
          role = 'pkwu';
          title = "Penilaian Guru PKWU";
          sub = "Nilai berdasarkan kekreatifan display dan konten promosi (0-100).";
        } else if (currentView === 'voting_culinary') {
          role = 'culinary';
          title = "Penilaian Guru Kuliner";
          sub = "Nilai berdasarkan cita rasa produk kuliner (0-100).";
        }

        return (
          <div className="animate-fade-in">
            <div className="mb-8 text-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">{title}</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">{sub}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {STANDS.map(stand => (
                <StandCard 
                  key={stand.id} 
                  stand={stand} 
                  userRole={role} 
                  onVoteComplete={handleVoteComplete}
                />
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setCurrentView('home')}
          >
            <img 
              src={LOGO_URL} 
              alt="Logo" 
              className="h-10 w-auto transition-transform group-hover:scale-105" 
            />
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg leading-tight text-slate-800">SMK Negeri 1</h1>
              <p className="text-xs font-semibold text-slate-500 tracking-wider">PURBALINGGA</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-4">
            {currentView !== 'home' && (
              <button 
                onClick={() => setCurrentView('home')}
                className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
              >
                Ke Beranda
              </button>
            )}
            <button 
              onClick={() => setCurrentView('dashboard')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm ${currentView === 'dashboard' ? 'bg-slate-900 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'}`}
            >
              Live Hasil
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             <img src={LOGO_URL} alt="Logo Footer" className="h-8" />
          </div>
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Bazar Gembira SMK Negeri 1 Purbalingga. All rights reserved.
          </p>
          <p className="text-slate-400 text-xs mt-2 max-w-md mx-auto">
            "{APP_SLOGAN}"
          </p>
        </div>
      </footer>

      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-up z-50 border border-slate-700">
          <div className="bg-green-500 rounded-full p-1">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <div>
            <h4 className="font-bold text-sm">Berhasil!</h4>
            <p className="text-xs text-slate-300">Data penilaian telah tersimpan.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;