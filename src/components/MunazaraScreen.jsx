import React from 'react';
import BookGrid from './BookGrid';

const MunazaraScreen = ({ onBack }) => {
  const books = [
    { id: 1, title: 'اظہار الحق', subtitle: 'Izhar-ul-Haq', author: 'رحمت اللہ کیرانوی', volumes: '4 Volumes' },
    { id: 2, title: 'تحفۃ الہند', subtitle: 'Tuhfat al-Hind', author: 'عبد اللہ غزنوی', volumes: '2 Volumes' },
    { id: 3, title: 'الجواب الصحیح', subtitle: 'Al-Jawab as-Sahih', author: 'ابن تیمیہ', volumes: '6 Volumes' },
    { id: 4, title: 'ہدایۃ الحیاری', subtitle: 'Hidayat al-Hayara', author: 'ابن قیم', volumes: '2 Volumes' },
    { id: 5, title: 'الملل والنحل', subtitle: 'Al-Milal wa al-Nihal', author: 'الشہرستانی', volumes: '3 Volumes' },
    { id: 6, title: 'الفصل', subtitle: 'Al-Fasl', author: 'ابن حزم', volumes: '5 Volumes' },
  ];

  return (
    <BookGrid
      books={books}
      title="مناظرہ"
      subtitle="Munazara - Debates & Discussions"
      icon="💭"
      bgColor="bg-orange-600"
      lightBg="bg-orange-100"
      accentColor="orange"
      onBack={onBack}
    />
  );
};

export default MunazaraScreen;
