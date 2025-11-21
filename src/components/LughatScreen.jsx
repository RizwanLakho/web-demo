import React from 'react';
import BookGrid from './BookGrid';

const LughatScreen = ({ onBack }) => {
  const books = [
    { id: 1, title: 'لسان العرب', subtitle: 'Lisan al-Arab', author: 'ابن منظور', volumes: '15 Volumes' },
    { id: 2, title: 'القاموس المحیط', subtitle: 'Al-Qamus al-Muhit', author: 'الفیروز آبادی', volumes: '4 Volumes' },
    { id: 3, title: 'الصحاح', subtitle: 'Al-Sihah', author: 'الجوہری', volumes: '6 Volumes' },
    { id: 4, title: 'تاج العروس', subtitle: 'Taj al-Arus', author: 'الزبیدی', volumes: '40 Volumes' },
    { id: 5, title: 'مختار الصحاح', subtitle: 'Mukhtar al-Sihah', author: 'الرازی', volumes: '1 Volume' },
    { id: 6, title: 'المصباح المنیر', subtitle: 'Al-Misbah al-Munir', author: 'الفیومی', volumes: '2 Volumes' },
  ];

  return (
    <BookGrid
      books={books}
      title="لغات"
      subtitle="Lughat - Arabic Lexicon"
      icon="📝"
      bgColor="bg-indigo-600"
      lightBg="bg-indigo-100"
      accentColor="indigo"
      onBack={onBack}
    />
  );
};

export default LughatScreen;
