import React, { useState } from 'react';

const SettingsScreen = ({ onBack }) => {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    autoSave: true,
    rtlMode: true,
  });

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const settingsGroups = [
    {
      title: 'عمومی ترتیبات',
      items: [
        {
          id: 'darkMode',
          icon: '🌙',
          label: 'ڈارک موڈ',
          subtitle: 'Dark Mode',
          type: 'toggle',
        },
        {
          id: 'rtlMode',
          icon: '⇄',
          label: 'دائیں سے بائیں',
          subtitle: 'RTL Mode',
          type: 'toggle',
        },
        {
          id: 'language',
          icon: '🌐',
          label: 'زبان',
          subtitle: 'اردو',
          type: 'select',
        },
      ],
    },
    {
      title: 'پڑھنے کی ترتیبات',
      items: [
        {
          id: 'autoSave',
          icon: '💾',
          label: 'خودکار محفوظ',
          subtitle: 'Auto Save Progress',
          type: 'toggle',
        },
        {
          id: 'fontSize',
          icon: '🔤',
          label: 'فونٹ سائز',
          subtitle: 'Medium',
          type: 'select',
        },
        {
          id: 'lineSpacing',
          icon: '📏',
          label: 'سطروں کا فاصلہ',
          subtitle: 'Normal',
          type: 'select',
        },
      ],
    },
    {
      title: 'اطلاعات',
      items: [
        {
          id: 'notifications',
          icon: '🔔',
          label: 'اطلاعات',
          subtitle: 'Push Notifications',
          type: 'toggle',
        },
        {
          id: 'dailyReminder',
          icon: '⏰',
          label: 'روزانہ یاددہانی',
          subtitle: '9:00 AM',
          type: 'select',
        },
      ],
    },
    {
      title: 'دیگر',
      items: [
        {
          id: 'about',
          icon: 'ℹ️',
          label: 'ایپ کے بارے میں',
          subtitle: 'Version 1.0.0',
          type: 'link',
        },
        {
          id: 'help',
          icon: '❓',
          label: 'مدد',
          subtitle: 'Help & Support',
          type: 'link',
        },
        {
          id: 'privacy',
          icon: '🛡️',
          label: 'رازداری',
          subtitle: 'Privacy Policy',
          type: 'link',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-teal-600">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-teal-100">
        <div className="rounded-br-[40px] bg-teal-600 px-6 pb-8 pt-16">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 transition-all hover:bg-white/30">
                <span className="text-2xl text-white">←</span>
              </button>
              <div className="flex-1 text-right">
                <p className="mb-1 text-sm font-medium text-teal-100">App Settings</p>
                <h1 className="font-urdu text-4xl font-bold text-white">ترتیبات</h1>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <span className="text-2xl">⚙️</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="min-h-screen rounded-tl-[40px] bg-teal-100 pb-12">
        <div className="mx-auto max-w-4xl px-6 pt-8">
          {/* User Profile Card */}
          <div className="mb-8 flex items-center gap-4 rounded-2xl border-2 border-slate-200 bg-white p-6">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-teal-600 text-3xl font-bold text-white">
              م
            </div>
            <div className="flex-1 text-right">
              <h2 className="mb-1 font-urdu text-2xl font-bold text-slate-800">مستخدم</h2>
              <p className="text-sm font-medium text-slate-500">user@example.com</p>
            </div>
            <button className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 transition-all hover:bg-slate-200">
              <span className="text-xl">✏️</span>
            </button>
          </div>

          {/* Settings Groups */}
          {settingsGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="mb-8">
              <h3 className="mb-4 px-2 font-urdu text-lg font-bold uppercase tracking-wide text-slate-500">
                {group.title}
              </h3>

              <div className="overflow-hidden rounded-2xl border-2 border-slate-200 bg-white">
                {group.items.map((item, itemIndex) => {
                  const isLast = itemIndex === group.items.length - 1;
                  return (
                    <div key={item.id}>
                      <button
                        className="w-full p-5 text-left transition-all hover:bg-slate-50"
                        onClick={() => {
                          if (item.type !== 'toggle') {
                            // Handle navigation for select/link types
                          }
                        }}>
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-teal-100 text-2xl">
                            {item.icon}
                          </div>
                          <div className="flex-1 text-right">
                            <h4 className="mb-1 font-urdu text-lg font-bold text-slate-800">
                              {item.label}
                            </h4>
                            <p className="text-sm font-medium text-slate-500">{item.subtitle}</p>
                          </div>
                          {item.type === 'toggle' && (
                            <label className="relative inline-flex cursor-pointer items-center">
                              <input
                                type="checkbox"
                                checked={settings[item.id] || false}
                                onChange={() => handleToggle(item.id)}
                                className="peer sr-only"
                              />
                              <div className="peer h-6 w-11 rounded-full bg-slate-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-teal-600 peer-checked:after:translate-x-full peer-focus:ring-2 peer-focus:ring-teal-300"></div>
                            </label>
                          )}
                          {item.type !== 'toggle' && (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                              <span className="text-xl">→</span>
                            </div>
                          )}
                        </div>
                      </button>
                      {!isLast && <div className="mx-20 h-px bg-slate-200"></div>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Logout Button */}
          <button className="mb-8 flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-red-200 bg-red-100 p-5 transition-all hover:bg-red-200">
            <span className="font-urdu text-lg font-bold text-red-600">لاگ آؤٹ</span>
            <span className="text-xl text-red-600">🚪</span>
          </button>

          {/* App Info */}
          <div className="text-center">
            <p className="mb-1 font-urdu text-sm font-semibold text-slate-500">
              مکتبہ ڈیجیٹل v1.0.0
            </p>
            <p className="text-xs font-medium text-slate-400">© 2024 All Rights Reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
