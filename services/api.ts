
// services/api.ts

// 🚨 【重要】请将下方的 URL 替换为您在 Google Apps Script "Deploy -> Web app" 后获得的 URL
// 必须以 "/exec" 结尾，不能是 "/dev"。
// 必须设置 "Who has access" 为 "Anyone"。
const API_ENDPOINT = "https://script.google.com/macros/s/AKfycbz9OmDmH2ML3VLfK8vcGPFN-vb6bJ6S1jWHf3l8Y1o/dev"; 

export interface QuestionDetail {
  id: number;
  stage: string;
  isCorrect: boolean;
  selectedOption: string; // Or constructed sentence
  latency: number; // in milliseconds
  attempts?: number; // For Scramble tasks
}

export interface SyntaxExamPayload {
  type: 'SYNTAX_EXAM';
  studentId: string;
  groupType: string;
  preScore: number;
  postScore: number;
  startTime: number;
  endTime: number;
  details: QuestionDetail[];
}

export interface WorkbookPayload {
  type: 'WORKBOOK';
  studentId: string;
  lesson: number;
  timestamp: number;
}

export const sendDataToBackend = async (data: SyntaxExamPayload | WorkbookPayload) => {
  // 🛡️ Safety Check for Developer URL
  if (API_ENDPOINT.endsWith('/dev')) {
    alert("系统配置错误：请使用 '/exec' 结尾的发布链接，不要使用 '/dev' 测试链接。请在 Google Apps Script 中重新部署为 Web App (Who has access: Anyone)。");
    console.error("❌ API Error: You are using a '/dev' URL. This will not work for users. Deploy as Web App -> Anyone -> Use '/exec' URL.");
    return;
  }

  try {
    // We use 'no-cors' and 'text/plain' to strictly avoid CORS preflight (OPTIONS) requests.
    // Google Apps Script doPost handles text/plain body parsing via JSON.parse(e.postData.contents).
    await fetch(API_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'text/plain', 
      },
      body: JSON.stringify(data),
    });
    console.log("✅ Data successfully sent to backend:", data);
  } catch (error) {
    console.error("❌ Failed to send data to backend:", error);
  }
};
