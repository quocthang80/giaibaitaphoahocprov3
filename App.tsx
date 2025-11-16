
import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { SolutionDisplay } from './components/SolutionDisplay';
import { solveChemistryProblem } from './services/geminiService';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SolveOptions } from './components/SolveOptions';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [solution, setSolution] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [customRequest, setCustomRequest] = useState<string>('');

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setSolution('');
    setError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!selectedFile) {
      setError('Vui lòng chọn một file đề bài.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSolution('');

    try {
      const result = await solveChemistryProblem(selectedFile, customRequest);
      setSolution(result);
    } catch (err) {
      console.error(err);
      setError('Đã xảy ra lỗi khi phân tích đề bài. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedFile, customRequest]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col h-full">
            <h2 className="text-2xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Tải lên Đề bài</h2>
            <p className="mb-4 text-gray-600 dark:text-gray-400">
              Tải lên file đề thi của bạn (.jpg, .png, .pdf, .docx). AI sẽ phân tích nội dung và đưa ra lời giải chi tiết.
            </p>
            <FileUpload onFileSelect={handleFileSelect} selectedFile={selectedFile} />
            <SolveOptions onChange={setCustomRequest} />
            <button
              onClick={handleSubmit}
              disabled={!selectedFile || isLoading}
              className="mt-4 w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out flex items-center justify-center shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang phân tích...
                </>
              ) : (
                'Giải Đề'
              )}
            </button>
          </div>

          {/* Output Panel */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col h-full">
            <SolutionDisplay
              markdownContent={solution}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
