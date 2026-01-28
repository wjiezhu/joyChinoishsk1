
// services/api.ts

// 🚨 URL provided by user. 
// NOTE: ".../dev" URLs are for testing and require the owner to be logged in. 
// For public student access, ensure you use the Deployment URL ending in ".../exec".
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
