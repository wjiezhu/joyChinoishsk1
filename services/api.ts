
// services/api.ts

// 🚨🚨🚨 请在此处粘贴您以 "/exec" 结尾的 URL 🚨🚨🚨
// 1. Google Apps Script -> Deploy -> Manage deployments
// 2. Edit -> Version: New version -> Who has access: Anyone -> Deploy
// 3. 复制 Web app URL
const API_ENDPOINT = "https://script.google.com/macros/s/AKfycbx-JcH4uv9NZjGqL8iZhPpMYDTLyJpme_LqMnlFBycAJdZ0g6OUpNKMb3GpP_vc2Oc/exec"; 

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
  console.log(`🚀 [${data.type}] 准备发送数据...`, data);

  // Warning only, do not block
  if (API_ENDPOINT.includes('/dev')) {
    console.warn("⚠️ 警告: 您正在使用 '/dev' 测试链接。建议使用 '/exec' 发布链接。");
  }

  try {
    // 使用 fetch 发送 POST 请求
    // mode: 'no-cors' 是必须的，因为 Google Apps Script 不支持标准的 CORS 响应头。
    await fetch(API_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'text/plain', // 避免触发 OPTIONS 预检请求
      },
      body: JSON.stringify(data),
    });

    console.log(`✅ [${data.type}] 请求已发出 (No-CORS). 请检查 Google Sheet。`);
    return true;
  } catch (error) {
    console.error(`❌ [${data.type}] 发送失败:`, error);
    return false;
  }
};

export const testBackendConnection = async () => {
  const success = await sendDataToBackend({
    type: 'PING',
    message: 'Test Connection from App',
    timestamp: Date.now()
  });
  return success;
};
