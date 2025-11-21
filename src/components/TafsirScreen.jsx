import React, { useState } from 'react';

const TafsirScreen = ({ onBack }) => {
  const [selectedBook, setSelectedBook] = useState(null);

  const books = [
    {
      id: 1,
      title: 'تفسیر ابن کثیر',
      subtitle: 'Tafsir Ibn Kathir',
      author: 'ابن کثیر',
      volumes: '10 Volumes',
      image: '/book1.jpg', // You'll need to add images to public folder
    },
    {
      id: 2,
      title: 'تفسیر طبری',
      subtitle: 'Tafsir al-Tabari',
      author: 'امام طبری',
      volumes: '24 Volumes',
      image: '/book2.jpg',
    },
    {
      id: 3,
      title: 'تفسیر قرطبی',
      subtitle: 'Tafsir al-Qurtubi',
      author: 'امام قرطبی',
      volumes: '20 Volumes',
      image: '/book3.jpg',
    },
    {
      id: 4,
      title: 'تفسیر جلالین',
      subtitle: 'Tafsir al-Jalalayn',
      author: 'جلال الدین',
      volumes: '1 Volume',
    },
    {
      id: 5,
      title: 'تفسیر بغوی',
      subtitle: 'Tafsir al-Baghawi',
      author: 'امام بغوی',
      volumes: '8 Volumes',
    },
    {
      id: 6,
      title: 'تفسیر نسفی',
      subtitle: 'Tafsir al-Nasafi',
      author: 'امام نسفی',
      volumes: '4 Volumes',
    },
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
                <p className="mb-1 text-sm font-medium text-teal-100">Tafsir Collection</p>
                <h1 className="font-urdu text-4xl font-bold text-white">تفسیر</h1>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <span className="text-2xl">📖</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="min-h-screen rounded-tl-[40px] bg-teal-100 pb-12">
        <div className="mx-auto max-w-7xl px-6 pt-8">
          <h2 className="mb-6 text-right font-urdu text-2xl font-bold text-slate-800">
            دستیاب کتب
          </h2>

          {/* Books Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => {
              const isActive = selectedBook === book.id;
              return (
                <button
                  key={book.id}
                  onClick={() => setSelectedBook(book.id)}
                  className={`group relative transition-all duration-300 ${
                    isActive ? 'scale-105' : 'hover:scale-105'
                  }`}
                  style={{ perspective: '1500px' }}>
                  <div
                    className={`relative rounded-xl border-2 bg-white p-4 shadow-2xl transition-all ${
                      isActive ? 'border-teal-600' : 'border-slate-200'
                    }`}
                    style={{ height: '240px', elevation: 14 }}>
                    <div className="flex h-full" style={{ transform: 'rotateY(-5deg)' }}>
                      {/* Left Page - Book Cover */}
                      <div
                        className="relative flex-1 overflow-hidden bg-gradient-to-br from-amber-100 to-amber-50"
                        style={{
                          borderTopLeftRadius: '12px',
                          borderBottomLeftRadius: '12px',
                          boxShadow: 'inset -4px 0 8px rgba(0,0,0,0.1)',
                        }}>
                        {book.image ? (
                          <img
                            src={book.image}
                            alt={book.title}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center p-4">
                            <div className="text-center">
                              <p className="mb-2 font-urdu text-xl font-bold text-teal-700">
                                {book.title}
                              </p>
                              <div className="mx-auto my-3 h-px w-16 bg-teal-400"></div>
                              <p className="font-urdu text-sm font-semibold text-teal-600">
                                {book.author}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Center Spine - Book Binding */}
                      <div
                        className="relative flex flex-col items-center justify-center gap-2 py-4"
                        style={{
                          width: '14px',
                          backgroundColor: '#6b5544',
                          boxShadow:
                            'inset 2px 0 4px rgba(0,0,0,0.3), inset -2px 0 4px rgba(0,0,0,0.3)',
                        }}>
                        {/* Binding stitching lines */}
                        {[...Array(8)].map((_, i) => (
                          <div
                            key={i}
                            className="h-px w-2 bg-amber-200/40"
                            style={{ opacity: 0.6 }}></div>
                        ))}
                      </div>

                      {/* Right Page - Book Info */}
                      <div
                        className="relative flex-1 p-4"
                        style={{
                          backgroundColor: '#fef9f3',
                          borderTopRightRadius: '12px',
                          borderBottomRightRadius: '12px',
                          boxShadow: 'inset 4px 0 8px rgba(0,0,0,0.05)',
                        }}>
                        {/* Paper texture lines */}
                        <div className="space-y-2">
                          {[...Array(9)].map((_, i) => (
                            <div
                              key={i}
                              className="h-px w-full bg-slate-200/50"
                              style={{ opacity: 0.3 }}></div>
                          ))}
                        </div>

                        {/* Book Info Overlay */}
                        <div className="absolute inset-0 flex flex-col justify-between p-4">
                          <div className="text-right">
                            <h3 className="mb-2 font-urdu text-lg font-bold text-slate-800">
                              {book.title}
                            </h3>
                            <p className="mb-3 text-xs font-semibold text-slate-500">
                              {book.subtitle}
                            </p>
                            <div className="mb-2 inline-block rounded-lg bg-teal-100 px-3 py-1">
                              <p className="font-urdu text-xs font-bold text-teal-700">
                                {book.author}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-xs font-medium text-slate-400">{book.volumes}</p>
                          </div>
                        </div>

                        {/* Page curl effect at bottom right */}
                        <div
                          className="absolute bottom-0 right-0"
                          style={{
                            width: '0',
                            height: '0',
                            borderLeft: '20px solid transparent',
                            borderBottom: '20px solid #f1f5f9',
                            borderBottomRightRadius: '12px',
                          }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Open Button */}
                  {isActive && (
                    <div className="mt-4 rounded-xl bg-teal-600 px-6 py-3 text-center font-urdu text-base font-bold text-white shadow-lg transition-all hover:bg-teal-700">
                      کھولیں
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Info Card */}
          <div className="mt-10 rounded-2xl border-2 border-teal-200 bg-teal-50 p-6">
            <div className="flex items-start gap-4">
              <span className="text-3xl">💡</span>
              <div className="flex-1 text-right">
                <h3 className="mb-2 font-urdu text-xl font-bold text-teal-700">
                  تفسیر کے بارے میں
                </h3>
                <p className="font-urdu text-sm leading-6 text-teal-800">
                  تفسیر قرآن مجید کی تشریح و تفصیل ہے جو اللہ تعالیٰ کے کلام کو سمجھنے میں
                  مدد فراہم کرتی ہے۔ یہاں مستند تفاسیر کا مجموعہ موجود ہے۔
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TafsirScreen;
