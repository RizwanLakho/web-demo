import React, { useState } from 'react';

const QuranDetailScreen = ({ surah, onBack }) => {
  const [selectedAyah, setSelectedAyah] = useState(1);
  const [selectedTab, setSelectedTab] = useState('translation'); // 'translation' or 'tafseer'
  const [selectedTafseer, setSelectedTafseer] = useState('ansarian');

  const tafaseer = [
    { id: 'ansarian', title: 'تفسیر انصاریان', color: '#059669' },
    { id: 'jalalain', title: 'تفسیر جلالین', color: '#2563eb' },
    { id: 'qurtubi', title: 'تفسیر قرطبی', color: '#9333ea' },
    { id: 'ibnKaseer', title: 'ابن کثیر', color: '#ea580c' },
    { id: 'maududi', title: 'تفہیم القرآن', color: '#e11d48' },
  ];

  const ayahs = [
    {
      number: 1,
      text: 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَـٰنِ ٱلرَّحِیمِ',
      translation: 'شروع اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے',
    },
    {
      number: 2,
      text: 'ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَـٰلَمِینَ',
      translation: 'تمام تعریفیں اللہ ہی کے لیے ہیں جو سارے جہانوں کا رب ہے',
    },
    {
      number: 3,
      text: 'ٱلرَّحۡمَـٰنِ ٱلرَّحِیمِ',
      translation: 'بڑا مہربان، نہایت رحم والا',
    },
    {
      number: 4,
      text: 'مَـٰلِكِ یَوۡمِ ٱلدِّینِ',
      translation: 'روزِ جزا کا مالک',
    },
    {
      number: 5,
      text: 'إِیَّاكَ نَعۡبُدُ وَإِیَّاكَ نَسۡتَعِینُ',
      translation: 'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں',
    },
    {
      number: 6,
      text: 'ٱهۡدِنَا ٱلصِّرَ ٰطَ ٱلۡمُسۡتَقِیمَ',
      translation: 'ہمیں سیدھا راستہ دکھا',
    },
    {
      number: 7,
      text: 'صِرَ ٰطَ ٱلَّذِینَ أَنۡعَمۡتَ عَلَیۡهِمۡ غَیۡرِ ٱلۡمَغۡضُوبِ عَلَیۡهِمۡ وَلَا ٱلضَّاۤلِّینَ',
      translation: 'ان لوگوں کا راستہ جن پر تو نے انعام کیا، ان کا نہیں جن پر غضب کیا گیا اور نہ گمراہوں کا',
    },
  ];

  const tafseerData = {
    ansarian: [
      'الحَمْدُ لِلّٰہِ رَبِّ الْعٰلَمِینَ — تمام تعریفیں اللہ کے لیے ہیں جو سب جہانوں کا پالنے والا ہے۔ یہ آیت اللہ تعالیٰ کی عظمت اور ربوبیت کا اعلان ہے۔',
      'الرَّحْمٰنِ الرَّحِیْمِ — بہت مہربان، ہمیشہ رحمت کرنے والا۔ اللہ کی رحمت تمام مخلوقات کو محیط ہے۔',
      'مَالِکِ یَوْمِ الدِّینِ — روزِ جزا کا مالک؛ بندے کو جواب دہ ہونا یاد دلاتی ہے۔ قیامت کے دن کا حقیقی مالک صرف اللہ ہے۔',
      'اِيَّاكَ نَعْبُدُ وَ اِيَّاكَ نَسْتَعِیْنُ — ہم صرف تیری ہی عبادت کرتے اور تجھ سے ہی مدد چاہتے ہیں۔ توحید کا مکمل اظہار۔',
      'اھْدِنَا الصِّرَاطَ الْمُسْتَقِیْمَ — ہمیں سیدھا راستہ دکھا، جو ہدایت والا راستہ ہے۔ یہ دعا ہر مسلمان کی بنیادی ضرورت ہے۔',
      'صِرَاطَ الَّذِیْنَ اَنْعَمْتَ عَلَیْہِمْ — ان لوگوں کا راستہ جن پر تو نے انعام فرمایا۔ انبیاء، صدیقین اور شہداء کا راستہ۔',
      'غَیْرِ الْمَغْضُوْبِ عَلَیْہِمْ — نہ وہ جن پر غضب کیا گیا اور نہ وہ ہدایت گمراہ۔ گمراہ لوگوں سے بچنے کی دعا۔',
    ],
    jalalain: [
      'جلالین: تعریف اللہ ہی کے لیے جو ہر شے کا رب ہے۔ یہ قرآن کی پہلی تعلیم ہے کہ حمد صرف اللہ کے لیے۔',
      'جلالین: رحم و کرم اس کے خاص صفات ہیں۔ اللہ کی رحمت ہر چیز سے پہلے ہے۔',
      'جلالین: یہ آیت قیامت کے مالک ہونے کی طرف اشارہ کرتی ہے۔ اس دن کوئی حکم نہیں چلے گا سوائے اللہ کے۔',
      'جلالین: عبادت اور استعانت کا اقرار ایک ساتھ ہے۔ یہ توحید کا کامل اظہار ہے۔',
      'جلالین: سیدھا راستہ مانگنا ہدایت کی طلب ہے۔ یہ راستہ اسلام کا راستہ ہے۔',
      'جلالین: انعام یافتہ لوگوں کے راستے کی طرف رہنمائی۔ یہ وہ لوگ ہیں جو اللہ کے محبوب ہیں۔',
      'جلالین: مغضوب اور گمراہ لوگوں سے بچنے کی دعا۔ یہ آخری درخواست ہے سورۃ میں۔',
    ],
    qurtubi: [
      'قرطبی: یہ آیت کائنات کی تعریف پیش کرتی ہے۔ اللہ کی ربوبیت تمام جہانوں پر محیط ہے۔',
      'قرطبی: واسع رحمت کا اظہار۔ رحمن اور رحیم دو الگ معانی رکھتے ہیں۔',
      'قرطبی: ریاست اور جزا کا مالک ظاہر ہوتا ہے۔ اس دن صرف اللہ کی بادشاہی ہوگی۔',
      'قرطبی: بندے کا خالص عبادت کا بیانیہ۔ عبادت میں کسی کو شریک نہیں کیا جا سکتا۔',
      'قرطبی: سیدھی ہدایت کی درخواست۔ یہ دعا ہر نماز میں دہرائی جاتی ہے۔',
      'قرطبی: راہ تو وہ ہے جس پر انعام ہوا۔ یہ راستہ نیکوکاروں کا راستہ ہے۔',
      'قرطبی: ہدف وہ ہے جس سے غضب و گمراہی دور رہے۔ یہ سورۃ کی آخری آیت ہے۔',
    ],
    ibnKaseer: [
      'ابن کثیر: تعریف اللہ کے لئے، جملہ کلام کی ابتدا۔ یہ قرآن کا پہلا حکم ہے۔',
      'ابن کثیر: رحمت اس کے صفات میں شامل ہے۔ اللہ کی رحمت لامحدود ہے۔',
      'ابن کثیر: ربِّ یومِ دین کا تصور۔ قیامت کا دن اللہ کی حکمرانی کا دن ہے۔',
      'ابن کثیر: عبادت و استعار کی اہمیت۔ یہ توحید کی بنیاد ہے۔',
      'ابن کثیر: سیدھا راستہ چاہنے کی ضرورت۔ یہ ہر مومن کی دعا ہے۔',
      'ابن کثیر: اللہ کے انعام یافتہ لوگوں کا تذکرہ۔ یہ وہ لوگ ہیں جنہیں اللہ نے ہدایت دی۔',
      'ابن کثیر: گمراہوں اور غضب کیے گئے سے بچاؤ۔ یہ نماز کی آخری دعا ہے۔',
    ],
    maududi: [
      'تفہیم القرآن: حمد کی جامع حقیقت بیان کی گئی۔ اللہ کی تعریف تمام تعریفوں سے بالاتر ہے۔',
      'تفہیم القرآن: رحم اور اس کا پوشیدہ مفہوم۔ اللہ کی رحمت کا دائرہ بہت وسیع ہے۔',
      'تفہیم القرآن: روزِ جزا کی ملکیت۔ اس دن صرف اللہ کی بادشاہت ہوگی۔',
      'تفہیم القرآن: عبادت کا فلسفہ اور استعانت۔ یہ مسلمان کے عقیدے کی بنیاد ہے۔',
      'تفہیم القرآن: سیدھا راستہ اور اس کی برکتیں۔ یہ راستہ اسلام ہے۔',
      'تفہیم القرآن: انعام یافتہ راستے کی خصوصیات۔ یہ نیک لوگوں کا راستہ ہے۔',
      'تفہیم القرآن: مغضوب اور ضالین سے مختلف راہ۔ یہ گمراہی سے بچنے کی دعا ہے۔',
    ],
  };

  const getCurrentTafseer = () => {
    const arr = tafseerData[selectedTafseer] || [];
    const index = selectedAyah - 1;
    return arr[index] || arr[0];
  };

  const currentTafseerObj = tafaseer.find((t) => t.id === selectedTafseer);

  return (
    <div className="flex h-screen flex-col bg-teal-600">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-teal-600 px-6 pb-4 pt-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 transition-all hover:bg-white/30">
              <span className="text-2xl text-white">←</span>
            </button>
            <div className="flex-1 text-center">
              <h1 className="font-quran text-3xl font-bold text-white">سورۃ الفاتحہ</h1>
              <p className="mt-1 text-sm font-medium text-teal-100">Surah Al-Fatihah - 7 Verses</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
              <span className="text-xl font-bold text-white">1</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quran Ayahs Section */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="mx-auto max-w-4xl space-y-3 pb-6">
          {/* Bismillah */}
          <div className="mb-6 text-center">
            <p className="font-quran text-4xl text-white">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَـٰنِ ٱلرَّحِیمِ</p>
          </div>

          {ayahs.map((ayah) => {
            const isActive = selectedAyah === ayah.number;
            return (
              <button
                key={ayah.number}
                onClick={() => setSelectedAyah(ayah.number)}
                className={`w-full rounded-2xl border-2 p-4 text-right transition-all ${
                  isActive
                    ? 'border-emerald-400 bg-teal-800/90 shadow-2xl'
                    : 'border-emerald-700/40 bg-teal-800/60 hover:border-emerald-500 hover:bg-teal-800/80'
                }`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-lg font-bold text-white">
                    {ayah.number}
                  </div>
                  <p className="flex-1 font-quran text-3xl leading-[3rem] text-white">
                    {ayah.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Translation/Tafseer Section */}
      <div className="flex h-[45%] flex-col rounded-t-3xl bg-white shadow-2xl">
        {/* Main Tabs */}
        <div className="border-b-2 border-slate-200 px-6 pt-4">
          <div className="mb-3 flex gap-3">
            <button
              onClick={() => setSelectedTab('translation')}
              className={`flex-1 rounded-xl py-3 transition-all ${
                selectedTab === 'translation' ? 'bg-teal-600 shadow-lg' : 'bg-slate-100'
              }`}>
              <span
                className={`font-urdu text-base font-bold ${
                  selectedTab === 'translation' ? 'text-white' : 'text-slate-500'
                }`}>
                ترجمہ
              </span>
            </button>
            <button
              onClick={() => setSelectedTab('tafseer')}
              className={`flex-1 rounded-xl py-3 transition-all ${
                selectedTab === 'tafseer' ? 'bg-teal-600 shadow-lg' : 'bg-slate-100'
              }`}>
              <span
                className={`font-urdu text-base font-bold ${
                  selectedTab === 'tafseer' ? 'text-white' : 'text-slate-500'
                }`}>
                تفسیر
              </span>
            </button>
          </div>
        </div>

        {/* Translation Content */}
        {selectedTab === 'translation' && (
          <div className="flex-1 overflow-y-auto px-6 pb-6 pt-4">
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="mb-2 font-urdu text-sm font-bold text-emerald-600">ترجمہ:</p>
              <p className="font-urdu text-right text-lg leading-9 text-slate-700">
                {ayahs[selectedAyah - 1]?.translation}
              </p>
            </div>

            {/* Additional Info */}
            <div className="mt-4 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div className="flex-1 text-right">
                  <p className="font-urdu text-sm leading-6 text-emerald-800">
                    آیت نمبر {selectedAyah} - یہ ترجمہ اردو میں ہے۔ مزید تفصیل کے لیے تفسیر ٹیب دیکھیں۔
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tafseer Content */}
        {selectedTab === 'tafseer' && (
          <div className="flex flex-1 flex-col">
            {/* Tafseer Selection Tabs */}
            <div className="border-b border-slate-100">
              <div className="flex gap-2 overflow-x-auto px-6 py-3">
                {tafaseer.map((t) => {
                  const isActive = selectedTafseer === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTafseer(t.id)}
                      className={`whitespace-nowrap rounded-xl px-4 py-2 transition-all ${
                        isActive ? 'bg-teal-600 shadow-lg' : 'bg-slate-100 hover:bg-slate-200'
                      }`}>
                      <span
                        className={`font-urdu text-sm font-bold ${
                          isActive ? 'text-white' : 'text-slate-600'
                        }`}>
                        {t.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6 pt-4">
              {/* Tafseer Text */}
              <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div
                    className="h-1 w-12 rounded-full"
                    style={{ backgroundColor: currentTafseerObj?.color }}></div>
                  <p className="font-urdu text-sm font-bold" style={{ color: currentTafseerObj?.color }}>
                    {currentTafseerObj?.title}
                  </p>
                </div>
                <p className="font-urdu text-right text-base leading-8 text-slate-700">
                  {getCurrentTafseer()}
                </p>
              </div>

              {/* Ayah Reference */}
              <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-center">
                <p className="font-urdu text-sm font-semibold text-emerald-700">
                  آیت نمبر {selectedAyah} کی تفسیر
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuranDetailScreen;
