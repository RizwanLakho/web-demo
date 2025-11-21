import { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import QuranScreen from './components/QuranScreen';
import TafsirScreen from './components/TafsirScreen';
import HadithScreen from './components/HadithScreen';
import FiqhScreen from './components/FiqhScreen';
import TareekhScreen from './components/TareekhScreen';
import MunazaraScreen from './components/MunazaraScreen';
import LughatScreen from './components/LughatScreen';
import HistoryScreen from './components/HistoryScreen';
import SettingsScreen from './components/SettingsScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case 'quran':
        return <QuranScreen onBack={() => setCurrentScreen('home')} />;
      case 'tafsir':
        return <TafsirScreen onBack={() => setCurrentScreen('home')} />;
      case 'hadith':
        return <HadithScreen onBack={() => setCurrentScreen('home')} />;
      case 'fiqh':
        return <FiqhScreen onBack={() => setCurrentScreen('home')} />;
      case 'tareekh':
        return <TareekhScreen onBack={() => setCurrentScreen('home')} />;
      case 'munazara':
        return <MunazaraScreen onBack={() => setCurrentScreen('home')} />;
      case 'lughat':
        return <LughatScreen onBack={() => setCurrentScreen('home')} />;
      case 'history':
        return <HistoryScreen onBack={() => setCurrentScreen('home')} />;
      case 'settings':
        return <SettingsScreen onBack={() => setCurrentScreen('home')} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderScreen()}

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t-2 border-slate-200 bg-white shadow-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-around px-6 py-4">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'home' ? 'scale-110 text-teal-600' : 'text-slate-400 hover:text-teal-600'
            }`}>
            <span className="text-2xl">🏠</span>
            <span className="text-xs font-bold">Home</span>
          </button>

          <button
            onClick={() => setCurrentScreen('quran')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'quran' ? 'scale-110 text-emerald-600' : 'text-slate-400 hover:text-emerald-600'
            }`}>
            <span className="text-2xl">📗</span>
            <span className="text-xs font-bold">Quran</span>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'history' ? 'scale-110 text-teal-600' : 'text-slate-400 hover:text-teal-600'
            }`}>
            <span className="text-2xl">⏰</span>
            <span className="text-xs font-bold">History</span>
          </button>

          <button
            onClick={() => setCurrentScreen('settings')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'settings' ? 'scale-110 text-teal-600' : 'text-slate-400 hover:text-teal-600'
            }`}>
            <span className="text-2xl">⚙️</span>
            <span className="text-xs font-bold">Settings</span>
          </button>
        </div>
      </div>

      {/* Add padding to prevent content from being hidden behind the bottom nav */}
      <div className="h-20"></div>
    </div>
  );
}

export default App;
