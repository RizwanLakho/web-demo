import React, { useState } from 'react';

const HistoryScreen = ({ onBack }) => {
  const [selectedBook, setSelectedBook] = useState(null);

  const recentBooks = [
    {
      id: 1,
      title: 'تفسیر ابن کثیر',
      subtitle: 'Tafsir Ibn Kathir',
      category: 'تفسیر',
      lastRead: 'آج، 2:30 PM',
      progress: 65,
      icon: '📖',
    },
    {
      id: 2,
      title: 'صحیح بخاری',
      subtitle: 'Sahih Bukhari',
      category: 'حدیث',
      lastRead: 'کل، 5:45 PM',
      progress: 42,
      icon: '📚',
    },
    {
      id: 3,
      title: 'البدایہ والنہایہ',
      subtitle: 'Al-Bidaya wa al-Nihaya',
      category: 'تاریخ',
      lastRead: '2 دن پہلے',
      progress: 28,
      icon: '🕌',
    },
    {
      id: 4,
      title: 'فقہ حنفی',
      subtitle: 'Hanafi Fiqh',
      category: 'فقہ',
      lastRead: '3 دن پہلے',
      progress: 85,
      icon: '⚖️',
    },
  ];

  const bookmarks = [
    { id: 1, title: 'سورۃ البقرۃ، آیت 255', book: 'قرآن مجید' },
    { id: 2, title: 'کتاب الایمان، باب 12', book: 'صحیح بخاری' },
    { id: 3, title: 'غزوہ بدر کی تفصیل', book: 'البدایہ والنہایہ' },
  ];

  return (
    <div className="min-h-screen bg-teal-600">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-teal-100">
        <div className="rounded-br-[40px] bg-teal-600 px-6 pb-8 pt-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 transition-all hover:bg-white/30">
                <span className="text-2xl text-white">←</span>
              </button>
              <div className="flex-1 text-right">
                <p className="mb-1 text-sm font-medium text-teal-100">Reading History</p>
                <h1 className="font-urdu text-4xl font-bold text-white">سابقہ</h1>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <span className="text-2xl">⏰</span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 flex gap-4">
              <div className="flex-1 rounded-xl bg-white/90 p-4">
                <p className="text-3xl font-bold text-teal-700">24</p>
                <p className="mt-1 font-urdu text-xs font-semibold text-teal-600">
                  کتب پڑھی گئیں
                </p>
              </div>
              <div className="flex-1 rounded-xl bg-white/90 p-4">
                <p className="text-3xl font-bold text-teal-700">156</p>
                <p className="mt-1 font-urdu text-xs font-semibold text-teal-600">نشانیاں</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="min-h-screen rounded-tl-[40px] bg-teal-100 pb-12">
        <div className="mx-auto max-w-7xl px-6 pt-8">
          <h2 className="mb-6 text-right font-urdu text-2xl font-bold text-slate-800">
            حالیہ پڑھی گئی کتب
          </h2>

          {/* Recent Books */}
          <div className="mb-10 space-y-4">
            {recentBooks.map((book) => {
              const isActive = selectedBook === book.id;
              return (
                <button
                  key={book.id}
                  onClick={() => setSelectedBook(book.id)}
                  className={`w-full rounded-2xl border-2 bg-white p-5 text-left transition-all ${
                    isActive
                      ? 'scale-105 border-teal-600 shadow-2xl'
                      : 'border-slate-200 shadow-lg hover:scale-105 hover:shadow-xl'
                  }`}>
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-teal-100 text-3xl">
                      {book.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="mb-2 flex items-start justify-between">
                        <div className="flex-1 text-right">
                          <h3 className="mb-1 font-urdu text-xl font-bold text-slate-800">
                            {book.title}
                          </h3>
                          <p className="text-sm font-semibold text-slate-500">{book.subtitle}</p>
                        </div>
                        <div className="ml-3 rounded-lg bg-teal-100 px-3 py-1">
                          <p className="font-urdu text-xs font-bold text-teal-700">
                            {book.category}
                          </p>
                        </div>
                      </div>

                      <p className="mb-3 text-sm font-medium text-slate-400">{book.lastRead}</p>

                      {/* Progress Bar */}
                      <div className="flex items-center gap-3">
                        <div className="h-2 flex-1 overflow-hidden rounded bg-slate-200">
                          <div
                            className="h-full rounded bg-teal-600"
                            style={{ width: `${book.progress}%` }}></div>
                        </div>
                        <p className="w-12 text-right text-sm font-bold text-teal-600">
                          {book.progress}%
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bookmarks Section */}
          <div className="mb-6 flex items-center justify-between">
            <button className="font-urdu text-sm font-semibold text-teal-600 hover:underline">
              تمام دیکھیں
            </button>
            <h2 className="text-right font-urdu text-2xl font-bold text-slate-800">نشانیاں</h2>
          </div>

          <div className="space-y-3">
            {bookmarks.map((bookmark) => (
              <button
                key={bookmark.id}
                className="w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-left transition-all hover:scale-105 hover:shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-amber-100 text-xl">
                    🔖
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="mb-1 font-urdu text-lg font-bold text-slate-800">
                      {bookmark.title}
                    </h3>
                    <p className="font-urdu text-sm font-medium text-slate-500">{bookmark.book}</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                    <span className="text-xl">→</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Info Banner */}
          <div className="mt-10 rounded-2xl border-2 border-teal-200 bg-teal-50 p-6">
            <div className="flex items-start gap-4">
              <span className="text-3xl">💡</span>
              <div className="flex-1 text-right">
                <h3 className="mb-2 font-urdu text-lg font-bold text-teal-700">
                  کیا آپ جانتے ہیں؟
                </h3>
                <p className="font-urdu text-sm leading-6 text-teal-800">
                  آپ کی پڑھائی کی پیشرفت خودکار طریقے سے محفوظ ہوتی رہتی ہے۔
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryScreen;
