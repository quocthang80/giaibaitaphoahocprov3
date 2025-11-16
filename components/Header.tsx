
import React from 'react';
import { AtomIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <AtomIcon className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mr-3" />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
          Trợ lý Giải Đề Hóa học
        </h1>
      </div>
    </header>
  );
};
