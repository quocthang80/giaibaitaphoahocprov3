
import React, { useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { DocumentIcon, DownloadIcon } from './icons';

interface SolutionDisplayProps {
  markdownContent: string;
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
    <div className="space-y-4 animate-pulse">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-md w-3/4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-full"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-5/6"></div>
        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-md w-1/2 mt-4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-full"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-full"></div>
    </div>
);


export const SolutionDisplay: React.FC<SolutionDisplayProps> = ({ markdownContent, isLoading, error }) => {
    const solutionRef = useRef<HTMLDivElement>(null);

    const handleExportPDF = async () => {
        const input = solutionRef.current;
        if (!input) return;
        
        try {
            const canvas = await html2canvas(input, { 
                scale: 2, // Higher scale for better quality
                useCORS: true, 
                backgroundColor: window.getComputedStyle(document.body).getPropertyValue('background-color')
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save('loi-giai-hoa-hoc.pdf');
        } catch (e) {
            console.error("Error exporting to PDF", e);
            alert("Không thể xuất PDF. Vui lòng thử lại.");
        }
    };
    
    const renderContent = () => {
        if (isLoading) {
            return <LoadingSkeleton />;
        }
        if (error) {
            return (
                <div className="text-center text-red-500">
                    <p className="font-bold">Lỗi!</p>
                    <p>{error}</p>
                </div>
            );
        }
        if (markdownContent) {
            return (
                <div ref={solutionRef} className="p-4 bg-white dark:bg-gray-800">
                    <ReactMarkdown
                        children={markdownContent}
                        remarkPlugins={[remarkMath]}
                        rehypePlugins={[rehypeKatex]}
                        components={{
                            h1: ({node, ...props}) => <h1 className="text-2xl font-bold mt-4 mb-2 border-b pb-2 dark:border-gray-600" {...props} />,
                            h2: ({node, ...props}) => <h2 className="text-xl font-semibold mt-3 mb-2" {...props} />,
                            ul: ({node, ...props}) => <ul className="list-disc list-inside mb-4 pl-4" {...props} />,
                            ol: ({node, ...props}) => <ol className="list-decimal list-inside mb-4 pl-4" {...props} />,
                            p: ({node, ...props}) => <p className="mb-4 leading-relaxed" {...props} />,
                            code: ({node, inline, ...props}) => {
                                if (inline) {
                                    return <code className="bg-gray-200 dark:bg-gray-700 rounded-md px-2 py-1 text-sm font-mono" {...props} />;
                                }
                                return <pre className="bg-gray-200 dark:bg-gray-700 rounded-md p-4 overflow-x-auto"><code {...props} /></pre>;
                            }
                        }}
                    />
                </div>
            );
        }
        return (
            <div className="text-center text-gray-500 dark:text-gray-400 flex flex-col items-center justify-center h-full">
                <DocumentIcon className="w-16 h-16 mb-4" />
                <h3 className="text-lg font-semibold">Lời giải chi tiết sẽ xuất hiện ở đây</h3>
                <p>Sau khi bạn tải đề bài và nhấn "Giải Đề".</p>
            </div>
        );
    }
    
    return (
        <div className="flex flex-col h-full">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Lời giải chi tiết</h2>
                {markdownContent && !isLoading && !error && (
                    <button
                        onClick={handleExportPDF}
                        className="flex items-center bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300 shadow-sm"
                    >
                        <DownloadIcon className="w-5 h-5 mr-2" />
                        Xuất PDF
                    </button>
                )}
            </div>
            <div className="flex-grow bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 overflow-y-auto">
                {renderContent()}
            </div>
        </div>
    );
};
