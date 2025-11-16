
import { GoogleGenAI } from "@google/genai";

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        // Fallback for ArrayBuffer
        const arrayBuffer = reader.result as ArrayBuffer;
        const bytes = new Uint8Array(arrayBuffer);
        let binary = '';
        bytes.forEach((byte) => binary += String.fromCharCode(byte));
        resolve(window.btoa(binary));
      }
    };
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const solveChemistryProblem = async (file: File, customRequest?: string): Promise<string> => {
    // This check is a safeguard. The API key should be set in the environment.
    if (!process.env.API_KEY) {
        throw new Error("API key not found. Please set the API_KEY environment variable.");
    }
  
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const filePart = await fileToGenerativePart(file);

    const basePrompt = `Bạn là một chuyên gia gia sư Hóa học. Nhiệm vụ của bạn là cung cấp một lời giải chi tiết, từng bước cho các bài toán hóa học trong tài liệu (ảnh, PDF, DOCX) do người dùng cung cấp.
    
YÊU CẦU CHUNG:
1.  Phân tích kỹ lưỡng đề bài trong file được tải lên.
2.  Trình bày lời giải một cách rõ ràng, logic và dễ hiểu cho học sinh cấp 3 hoặc sinh viên đại học.
3.  Đối với TẤT CẢ các phương trình toán học, công thức hóa học, và phương trình phản ứng, BẮT BUỘC sử dụng cú pháp LaTeX.
    -   Sử dụng $$...$$ cho các công thức hiển thị trên một dòng riêng.
    -   Sử dụng $...$ cho các công thức nội dòng.
    -   Ví dụ: Phương trình phản ứng $2H_2 + O_2 \\rightarrow 2H_2O$. Nồng độ mol được tính bằng công thức $$C_M = \\frac{n}{V}$$.
4.  Sử dụng định dạng Markdown để cấu trúc câu trả lời (tiêu đề, danh sách, in đậm, in nghiêng) để tăng tính dễ đọc.
5.  Giải thích cặn kẽ từng bước, bao gồm cả các khái niệm và định luật hóa học có liên quan.
6.  Kiểm tra lại kết quả cuối cùng để đảm bảo tính chính xác.`;

    let finalPrompt: string;

    if (customRequest && customRequest.trim()) {
        finalPrompt = `${basePrompt}

YÊU CẦU CỤ THỂ TỪ NGƯỜI DÙNG:
"""
${customRequest}
"""
Dựa vào yêu cầu cụ thể trên, hãy giải bài toán trong tài liệu.`;
    } else {
        finalPrompt = `${basePrompt}

Hãy giải toàn bộ đề bài trong tài liệu.`;
    }

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: [{ parts: [{ text: finalPrompt }, filePart] }],
    });

    return response.text;
};
