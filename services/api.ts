
// services/api.ts

// 🚨 REMPLACER CECI PAR L'URL DE VOTRE GOOGLE APPS SCRIPT WEB APP
// 🚨 REPLACE THIS WITH YOUR GOOGLE APPS SCRIPT WEB APP URL
const API_ENDPOINT = "https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec"; 

export interface QuestionDetail {
  id: number;
  stage: string;
  isCorrect: boolean;
  selectedOption: string;
  latency: number; // in milliseconds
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
  if (API_ENDPOINT.includes("YOUR_SCRIPT_ID_HERE")) {
    console.warn("API Endpoint not configured. Data not sent:", data);
    return;
  }

  try {
    // Using 'no-cors' mode is standard for posting to Google Apps Script from frontend
    // Note: You won't get a readable JSON response in 'no-cors' mode, but the POST works.
    await fetch(API_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    console.log("Data successfully sent to backend:", data);
  } catch (error) {
    console.error("Failed to send data to backend:", error);
  }
};
