
import React, { useState, useEffect } from 'react';

interface SolveOptionsProps {
  onChange: (request: string) => void;
}

type SolveMode = 'full' | 'partial';

export const SolveOptions: React.FC<SolveOptionsProps> = ({ onChange }) => {
  const [mode, setMode] = useState<SolveMode>('full');
  const [requestText, setRequestText] = useState('');

  useEffect(() => {
    if (mode === 'full') {
      onChange('');
    } else {
      onChange(requestText);
    }
  }, [mode, requestText, onChange]);

  const handleModeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMode(e.target.value as SolveMode);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setRequestText(e.target.value);
  };

  return (
    <div className="mt-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Tùy chọn giải đề</h3>
      <fieldset className="space-y-2">
        <legend className="sr-only">Tùy chọn giải đề</legend>
        <div className="flex items-center">
          <input
            id="solve-full"
            name="solve-mode"
            type="radio"
            value="full"
            checked={mode === 'full'}
            onChange={handleModeChange}
            className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
          />
          <label htmlFor="solve-full" className="ml-3 block text-sm font-medium text-gray-700 dark:text-gray-200">
            Giải toàn bộ đề
          </label>
        </div>
        <div className="flex items-center">
          <input
            id="solve-partial"
            name="solve-mode"
            type="radio"
            value="partial"
            checked={mode === 'partial'}
            onChange={handleModeChange}
            className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
          />
          <label htmlFor="solve-partial" className="ml-3 block text-sm font-medium text-gray-700 dark:text-gray-200">
            Giải theo yêu cầu
          </label>
        </div>
      </fieldset>
      
      {mode === 'partial' && (
        <div className="transition-all duration-300 ease-in-out">
          <label htmlFor="custom-request" className="sr-only">Yêu cầu cụ thể</label>
          <textarea
            id="custom-request"
            name="custom-request"
            rows={4}
            className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Ví dụ: 'Chỉ giải câu 2 và 4', 'Tóm tắt các bước chính để giải bài toán này',..."
            value={requestText}
            onChange={handleTextChange}
          />
        </div>
      )}
    </div>
  );
};
