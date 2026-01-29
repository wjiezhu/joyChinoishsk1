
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

export const sendDataToBackend = async (data: SyntaxExamPayload | WorkbookPayload) => {
  console.log("🚀 准备发送数据...", data);

  // Warning only, do not block
  if (API_ENDPOINT.includes('/dev')) {
    console.warn("⚠️ 警告: 您正在使用 '/dev' 测试链接。如果未登录 Google 账号，数据发送将失败。建议使用 '/exec' 发布链接。");
  }

  try {
    // 使用 fetch 发送 POST 请求
    // mode: 'no-cors' 是必须的，因为 Google Apps Script 不支持标准的 CORS 响应头。
    // 这意味着 response.ok 和 response.status 将不可读 (opaque)，但请求实际上会发送成功。
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'text/plain', // 避免触发 OPTIONS 预检请求
      },
      body: JSON.stringify(data),
    });

    // 在 no-cors 模式下，我们无法检查 response.ok，只能假设没有抛出错误即为发送出去了
    console.log("✅ 请求已发送 (No-CORS mode). 请检查 Google Sheet 是否有新行。");
    
  } catch (error) {
    console.error("❌ 发送失败:", error);
    alert("数据发送失败，请检查网络或联系管理员。");
  }
};
