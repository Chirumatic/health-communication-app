import { useState } from "react";
import { therapyRespond } from "../services/api";

export default function TherapyPage() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const handleSend = async () => {
    try {
      const res = await therapyRespond(message);
      setResponse(res.response);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Therapy Chat</h2>

      <textarea
        rows={3}
        style={{ width: "100%", fontSize: 16 }}
        placeholder="How are you feeling?"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={handleSend} style={{ marginTop: 10 }}>
        Send
      </button>

      {response && (
        <div style={{ marginTop: 20 }}>
          <strong>AI:</strong> {response}
        </div>
      )}
    </div>
  );
}
