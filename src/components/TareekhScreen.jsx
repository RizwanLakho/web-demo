import React from 'react';
import BookGrid from './BookGrid';

const TareekhScreen = ({ onBack }) => {
  const books = [
    { id: 1, title: 'البدایہ والنہایہ', subtitle: 'Al-Bidaya wa al-Nihaya', author: 'ابن کثیر', volumes: '14 Volumes' },
    { id: 2, title: 'تاریخ طبری', subtitle: 'History of al-Tabari', author: 'امام طبری', volumes: '39 Volumes' },
    { id: 3, title: 'سیرت ابن ہشام', subtitle: 'Sirah Ibn Hisham', author: 'ابن ہشام', volumes: '4 Volumes' },
    { id: 4, title: 'الکامل فی التاریخ', subtitle: 'Al-Kamil fi al-Tarikh', author: 'ابن الاثیر', volumes: '11 Volumes' },
    { id: 5, title: 'تاریخ ابن خلدون', subtitle: 'Muqaddimah Ibn Khaldun', author: 'ابن خلدون', volumes: '7 Volumes' },
    { id: 6, title: 'الروض الانف', subtitle: 'Al-Rawd al-Unuf', author: 'السہیلی', volumes: '8 Volumes' },
  ];

  return (
    <BookGrid
      books={books}
      title="تاریخ"
      subtitle="Tareekh - Islamic History"
      icon="🕌"
      bgColor="bg-purple-600"
      lightBg="bg-purple-100"
      accentColor="purple"
      onBack={onBack}
    />
  );
};

export default TareekhScreen;
