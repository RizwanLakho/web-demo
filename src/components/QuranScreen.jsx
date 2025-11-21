import React, { useState } from 'react';
import QuranDetailScreen from './QuranDetailScreen';

const QuranScreen = ({ onBack }) => {
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  // Sample data - first 10 Surahs
  const surahs = [
    { id: 1, number: 1, name: 'الفاتحہ', nameEnglish: 'Al-Fatihah', meaning: 'The Opening', verses: 7, revelation: 'Meccan' },
    { id: 2, number: 2, name: 'البقرۃ', nameEnglish: 'Al-Baqarah', meaning: 'The Cow', verses: 286, revelation: 'Medinan' },
    { id: 3, number: 3, name: 'آل عمران', nameEnglish: 'Ali Imran', meaning: 'Family of Imran', verses: 200, revelation: 'Medinan' },
    { id: 4, number: 4, name: 'النساء', nameEnglish: 'An-Nisa', meaning: 'The Women', verses: 176, revelation: 'Medinan' },
    { id: 5, number: 5, name: 'المائدۃ', nameEnglish: 'Al-Maidah', meaning: 'The Table Spread', verses: 120, revelation: 'Medinan' },
    { id: 6, number: 6, name: 'الانعام', nameEnglish: 'Al-Anam', meaning: 'The Cattle', verses: 165, revelation: 'Meccan' },
    { id: 7, number: 7, name: 'الاعراف', nameEnglish: 'Al-Araf', meaning: 'The Heights', verses: 206, revelation: 'Meccan' },
    { id: 8, number: 8, name: 'الانفال', nameEnglish: 'Al-Anfal', meaning: 'The Spoils of War', verses: 75, revelation: 'Medinan' },
    { id: 9, number: 9, name: 'التوبۃ', nameEnglish: 'At-Tawbah', meaning: 'The Repentance', verses: 129, revelation: 'Medinan' },
    { id: 10, number: 10, name: 'یونس', nameEnglish: 'Yunus', meaning: 'Jonah', verses: 109, revelation: 'Meccan' },
  ];

  // Show detail screen if a surah is selected
  if (showDetail && selectedSurah) {
    return (
      <QuranDetailScreen
        surah={surahs.find((s) => s.id === selectedSurah)}
        onBack={() => setShowDetail(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-emerald-600">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-emerald-100">
        <div className="rounded-br-[40px] bg-emerald-600 px-6 pb-8 pt-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 transition-all hover:bg-white/30">
                <span className="text-2xl text-white">←</span>
              </button>
              <div className="flex-1 text-right">
                <p className="mb-1 text-sm font-medium text-emerald-100">Holy Quran</p>
                <h1 className="font-quran text-5xl font-bold text-white">القرآن الكريم</h1>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <span className="text-2xl">📗</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 flex gap-3">
              <div className="flex-1 rounded-xl bg-white/90 p-3 text-center">
                <p className="text-2xl font-bold text-emerald-700">114</p>
                <p className="mt-1 font-urdu text-xs font-semibold text-emerald-600">سورتیں</p>
              </div>
              <div className="flex-1 rounded-xl bg-white/90 p-3 text-center">
                <p className="text-2xl font-bold text-emerald-700">6236</p>
                <p className="mt-1 font-urdu text-xs font-semibold text-emerald-600">آیات</p>
              </div>
              <div className="flex-1 rounded-xl bg-white/90 p-3 text-center">
                <p className="text-2xl font-bold text-emerald-700">30</p>
                <p className="mt-1 font-urdu text-xs font-semibold text-emerald-600">پارے</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="min-h-screen rounded-tl-[40px] bg-emerald-100 pb-12">
        <div className="mx-auto max-w-7xl px-6 pt-8">
          {/* Search Bar */}
          <div className="mb-6 flex items-center rounded-2xl border-2 border-slate-200 bg-white px-5 py-4 shadow-lg">
            <span className="text-2xl">🔍</span>
            <input
              type="text"
              placeholder="سورت تلاش کریں..."
              className="flex-1 bg-transparent px-4 text-right font-urdu text-lg text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>

          <h2 className="mb-6 text-right font-urdu text-2xl font-bold text-slate-800">
            سورتیں
          </h2>

          {/* Surahs List */}
          <div className="space-y-3">
            {surahs.map((surah) => {
              const isActive = selectedSurah === surah.id;
              return (
                <button
                  key={surah.id}
                  onClick={() => {
                    setSelectedSurah(surah.id);
                    setShowDetail(true);
                  }}
                  className={`group w-full rounded-2xl border-2 bg-white p-5 text-left transition-all ${
                    isActive
                      ? 'scale-105 border-emerald-600 shadow-2xl'
                      : 'border-slate-200 shadow-lg hover:scale-105 hover:border-emerald-400 hover:shadow-xl'
                  }`}>
                  <div className="flex items-center gap-4">
                    {/* Surah Number */}
                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-100 transition-all group-hover:bg-emerald-200">
                      <span className="text-2xl font-bold text-emerald-700">{surah.number}</span>
                    </div>

                    {/* Surah Info */}
                    <div className="flex-1">
                      <div className="mb-2 flex items-start justify-between">
                        <div className="flex-1 text-right">
                          <h3 className="mb-1 font-quran text-2xl font-bold text-slate-800">
                            {surah.name}
                          </h3>
                          <p className="text-sm font-semibold text-slate-500">
                            {surah.nameEnglish}
                          </p>
                          <p className="text-xs font-medium italic text-slate-400">
                            {surah.meaning}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex gap-3">
                          <span
                            className={`rounded-lg px-3 py-1 text-xs font-bold ${
                              surah.revelation === 'Meccan'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                            {surah.revelation}
                          </span>
                        </div>
                        <div className="text-left">
                          <p className="font-urdu text-sm font-semibold text-emerald-600">
                            {surah.verses} آیات
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 transition-all group-hover:bg-emerald-100">
                      <span className="text-xl">→</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Load More Button */}
          <button className="mt-6 w-full rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-4 font-urdu text-base font-bold text-emerald-700 transition-all hover:bg-emerald-100">
            مزید سورتیں دیکھیں (104 باقی)
          </button>

          {/* Info Banner */}
          <div className="mt-10 rounded-2xl border-2 border-emerald-200 bg-white p-6 shadow-lg">
            <div className="flex items-start gap-4">
              <span className="text-4xl">☪️</span>
              <div className="flex-1 text-right">
                <h3 className="mb-2 font-urdu text-xl font-bold text-emerald-700">
                  قرآن مجید کے بارے میں
                </h3>
                <p className="font-urdu text-sm leading-7 text-slate-700">
                  قرآن مجید اللہ تعالیٰ کا کلام ہے جو حضرت محمد صلی اللہ علیہ وسلم پر نازل کیا گیا۔
                  اس میں 114 سورتیں، 6236 آیات اور 30 پارے ہیں۔ یہ انسانیت کے لیے ہدایت کا مکمل ذریعہ ہے۔
                </p>
              </div>
            </div>
          </div>

          {/* Reading Options */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <button className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-5 transition-all hover:scale-105 hover:border-emerald-400 hover:shadow-xl">
              <span className="text-3xl">📖</span>
              <div className="flex-1 text-right">
                <p className="font-urdu text-base font-bold text-slate-800">عربی متن</p>
                <p className="text-xs font-medium text-slate-500">Arabic Text</p>
              </div>
            </button>

            <button className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-5 transition-all hover:scale-105 hover:border-emerald-400 hover:shadow-xl">
              <span className="text-3xl">🇵🇰</span>
              <div className="flex-1 text-right">
                <p className="font-urdu text-base font-bold text-slate-800">اردو ترجمہ</p>
                <p className="text-xs font-medium text-slate-500">Urdu Translation</p>
              </div>
            </button>

            <button className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-5 transition-all hover:scale-105 hover:border-emerald-400 hover:shadow-xl">
              <span className="text-3xl">🔊</span>
              <div className="flex-1 text-right">
                <p className="font-urdu text-base font-bold text-slate-800">تلاوت سنیں</p>
                <p className="text-xs font-medium text-slate-500">Listen Recitation</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuranScreen;
