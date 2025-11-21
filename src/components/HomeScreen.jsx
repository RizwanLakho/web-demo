import React, { useState } from 'react';

const HomeScreen = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {
      id: 0,
      name: 'قرآن مجید',
      subtitle: 'Holy Quran',
      icon: '📗',
      color: 'bg-emerald-600',
      hoverColor: 'hover:bg-emerald-700',
      route: 'quran',
    },
    {
      id: 1,
      name: 'تفسیر',
      subtitle: 'Tafsir - Quranic Exegesis',
      icon: '📖',
      color: 'bg-teal-600',
      hoverColor: 'hover:bg-teal-700',
      route: 'tafsir',
    },
    {
      id: 2,
      name: 'حدیث',
      subtitle: 'Hadith - Prophetic Traditions',
      icon: '📚',
      color: 'bg-teal-600',
      hoverColor: 'hover:bg-teal-700',
      route: 'hadith',
    },
    {
      id: 3,
      name: 'فقہ',
      subtitle: 'Fiqh - Islamic Jurisprudence',
      icon: '⚖️',
      color: 'bg-teal-600',
      hoverColor: 'hover:bg-teal-700',
      route: 'fiqh',
    },
    {
      id: 4,
      name: 'تاریخ',
      subtitle: 'Tareekh - Islamic History',
      icon: '🕌',
      color: 'bg-teal-600',
      hoverColor: 'hover:bg-teal-700',
      route: 'tareekh',
    },
    {
      id: 5,
      name: 'مناظرہ',
      subtitle: 'Munazara - Debates & Discussions',
      icon: '💭',
      color: 'bg-teal-600',
      hoverColor: 'hover:bg-teal-700',
      route: 'munazara',
    },
    {
      id: 6,
      name: 'لغات',
      subtitle: 'Lughat - Arabic Lexicon',
      icon: '📝',
      color: 'bg-teal-600',
      hoverColor: 'hover:bg-teal-700',
      route: 'lughat',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 to-teal-700">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-teal-100">
        <div className="rounded-br-[40px] bg-gradient-to-br from-teal-600 to-teal-700 px-6 pb-8 pt-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex-1">
                <p className="mb-2 text-sm font-medium text-teal-100">Islamic Digital Library</p>
                <h1 className="font-urdu text-5xl font-bold text-white">مکتبہ ڈیجیٹل</h1>
              </div>
              <div className="flex items-center justify-center rounded-full bg-white/20 p-4">
                <span className="text-4xl">📚</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-6 flex items-center rounded-2xl bg-white/95 px-5 py-4 shadow-xl">
              <span className="text-2xl">🔍</span>
              <input
                type="text"
                placeholder="کتب تلاش کریں..."
                className="flex-1 bg-transparent px-4 text-right font-urdu text-lg text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="min-h-screen rounded-tl-[40px] bg-teal-100 pb-12">
        <div className="mx-auto max-w-7xl px-6 pt-8">
          <h2 className="mb-6 text-right font-urdu text-3xl font-bold text-slate-800">
            اقسام
          </h2>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    onNavigate(category.route);
                  }}
                  className={`group relative overflow-hidden rounded-2xl border-2 bg-white p-6 text-left transition-all duration-300 ${
                    isActive
                      ? 'scale-105 border-teal-600 shadow-2xl'
                      : 'border-slate-200 shadow-lg hover:scale-105 hover:border-teal-400 hover:shadow-2xl'
                  }`}>
                  {/* Icon */}
                  <div
                    className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${category.color} text-4xl shadow-lg transition-transform group-hover:scale-110`}>
                    {category.icon}
                  </div>

                  {/* Content */}
                  <h3 className="mb-2 font-urdu text-2xl font-bold text-slate-800">
                    {category.name}
                  </h3>
                  <p className="text-sm font-semibold text-slate-500">{category.subtitle}</p>

                  {/* Arrow */}
                  <div className="absolute bottom-6 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 transition-all group-hover:bg-teal-100">
                    <span className="text-xl">→</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-5 text-center">
              <p className="text-4xl font-bold text-teal-600">1,234</p>
              <p className="mt-2 font-urdu text-sm font-semibold text-slate-600">کل کتب</p>
            </div>
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-5 text-center">
              <p className="text-4xl font-bold text-teal-600">456</p>
              <p className="mt-2 font-urdu text-sm font-semibold text-slate-600">زیر مطالعہ</p>
            </div>
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-5 text-center">
              <p className="text-4xl font-bold text-teal-600">789</p>
              <p className="mt-2 font-urdu text-sm font-semibold text-slate-600">مکمل شدہ</p>
            </div>
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-5 text-center">
              <p className="text-4xl font-bold text-teal-600">321</p>
              <p className="mt-2 font-urdu text-sm font-semibold text-slate-600">نشانیاں</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
