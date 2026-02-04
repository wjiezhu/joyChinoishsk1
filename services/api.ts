
// services/api.ts

// 🚨🚨🚨 必须更新：请在此处粘贴您刚刚在 "New deployment" 中生成的 URL 🚨🚨🚨
const API_ENDPOINT = "https://script.google.com/macros/s/AKfycbynjiqYLG4a1pL8vMlAqjNgD0WH2dPuKWNZB1dZIA83RGt_pIHoPX6_9XTuDhWvOlDH/exec"; 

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

// Simple ping payload for testing
export interface PingPayload {
  type: 'PING';
  message: string;
  timestamp: number;
}

export const sendDataToBackend = async (data: SyntaxExamPayload | WorkbookPayload | PingPayload) => {
  // Debug Log: Check which URL is actually being used
  console.log(`🚀 [${data.type}] 发送目标 URL:`, API_ENDPOINT);
  console.log(`📦 [${data.type}] 数据内容:`, data);

  if (API_ENDPOINT.includes('CHANGE_THIS') || !API_ENDPOINT.startsWith('http')) {
    alert("❌ 错误：请在 services/api.ts 中更新您的 Google Script URL！");
    return false;
  }

  // Warning only, do not block
  if (API_ENDPOINT.includes('/dev')) {
    console.warn("⚠️ 警告: 您正在使用 '/dev' 测试链接。建议使用 '/exec' 发布链接。");
  }

  try {
    // 使用 fetch 发送 POST 请求
    await fetch(API_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'text/plain', // 避免触发 OPTIONS 预检请求
      },
      body: JSON.stringify(data),
    });

    console.log(`✅ [${data.type}] 请求已发出 (No-CORS). 请去 Google Sheet 检查 "Raw_Logs" 页面。`);
    return true;
  } catch (error) {
    console.error(`❌ [${data.type}] 发送失败:`, error);
    return false;
  }
};

export const testBackendConnection = async () => {
  const success = await sendDataToBackend({
    type: 'PING',
    message: 'Test Connection v2',
    timestamp: Date.now()
  });
  return success;
};
