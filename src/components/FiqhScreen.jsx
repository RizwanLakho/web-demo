import React, { useState } from 'react';
import BookGrid from './BookGrid';

const FiqhScreen = ({ onBack }) => {
  const books = [
    { id: 1, title: 'الہدایہ', subtitle: 'Al-Hidayah', author: 'المرغینانی', volumes: '4 Volumes' },
    { id: 2, title: 'الموطا', subtitle: 'Al-Muwatta', author: 'امام مالک', volumes: '2 Volumes' },
    { id: 3, title: 'المغنی', subtitle: 'Al-Mughni', author: 'ابن قدامہ', volumes: '14 Volumes' },
    { id: 4, title: 'المجموع', subtitle: 'Al-Majmu', author: 'النووی', volumes: '20 Volumes' },
    { id: 5, title: 'المحلی', subtitle: 'Al-Muhalla', author: 'ابن حزم', volumes: '11 Volumes' },
    { id: 6, title: 'بدائع الصنائع', subtitle: 'Badai al-Sanai', author: 'الکاسانی', volumes: '7 Volumes' },
  ];

  return (
    <BookGrid
      books={books}
      title="فقہ"
      subtitle="Fiqh - Islamic Jurisprudence"
      icon="⚖️"
      bgColor="bg-rose-600"
      lightBg="bg-rose-100"
      accentColor="rose"
      onBack={onBack}
    />
  );
};

export default FiqhScreen;
