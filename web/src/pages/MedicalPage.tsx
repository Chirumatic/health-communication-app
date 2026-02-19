import React, { useState } from "react";
import { transcribeSpeechNew, TranscribeResponse } from "../services/api";

const bodyParts = [
  "Head", "Chest", "Arm", "Leg", "Stomach",
  "Back", "Neck", "Hand", "Foot",
];

export default function MedicalPage() {
  const [inputText, setInputText] = useState("");
  const [detectedPart, setDetectedPart] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Send text to backend and update detectedPart
  const processText = async (text: string) => {
    try {
      setError(null);
      const res: TranscribeResponse = await transcribeSpeechNew(text);
      setDetectedPart(res.bodyPart || "Unknown");
    } catch (err) {
      console.error("API Error:", err);
      setError("Failed to reach the medical server. Please check your connection.");
    }
  };

  // Real microphone input
  const handleSpeak = async () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Your browser does not support speech recognition.");
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsRecording(true);
    setInputText("");
    setDetectedPart(null);

    recognition.start();

    recognition.onresult = async (event: any) => {
      const spokenText = event.results[0][0].transcript;
      setInputText(spokenText);
      await processText(spokenText);
      setIsRecording(false);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setError("Speech recognition failed. Please try again.");
      setIsRecording(false);
    };

    recognition.onend = () => setIsRecording(false);
  };

  // Handle typed input
  const handleType = async () => {
    if (!inputText.trim()) return;
    await processText(inputText);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "600px" }}>
      <h1>Medical Assistance</h1>

      {error && (
        <div style={{ color: "red", marginBottom: "1rem", fontWeight: "bold" }}>
          {error}
        </div>
      )}

      <div style={{ marginTop: "1rem" }}>
        <button onClick={handleSpeak} disabled={isRecording}>
          {isRecording ? "Recording..." : "🎤 Speak Symptoms"}
        </button>
        <button onClick={handleType} style={{ marginLeft: "1rem" }}>
          🔍 Analyze Text
        </button>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your symptoms here, e.g., My chest hurts"
          rows={4}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      {detectedPart && (
        <div style={{ marginTop: "2rem", borderTop: "1px solid #ccc", paddingTop: "1rem" }}>
          <h3>
            Detected Body Part: <span style={{ color: "#007bff" }}>{detectedPart}</span>
          </h3>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>Select manually if incorrect:</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {bodyParts.map((part) => (
              <button
                key={part}
                onClick={() => setDetectedPart(part)}
                style={{
                  backgroundColor: detectedPart === part ? "#007bff" : "#f0f0f0",
                  color: detectedPart === part ? "white" : "black",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
              >
                {part}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
