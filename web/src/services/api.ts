import axios from "axios";

const API_BASE = "http://localhost:8000";

// Define the shape of the data coming back from your Python/Node backend
export interface TranscribeResponse {
  bodyPart: string;
  originalText?: string;
}

export const transcribeSpeechNew = async (text: string): Promise<TranscribeResponse> => {
  const res = await axios.post(`${API_BASE}/api/speech/transcribe`, { text });
  return res.data;
};

export const therapyRespond = async (message: string): Promise<{ response: string }> => {
  const res = await axios.post(`${API_BASE}/api/therapy/respond`, { message });
  return res.data;
};

export const testBackend = async (): Promise<{ message: string }> => {
  try {
    const res = await axios.get(`${API_BASE}/`);
    return res.data;
  } catch (error) {
    console.error("Error calling backend:", error);
    return { message: "Failed to connect to backend" };
  }
};