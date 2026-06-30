"use client";
import { useState, useEffect } from "react";
export default function SupportPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [issueType, setIssueType] = useState("Login Problem");
  const [message, setMessage] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      const user = JSON.parse(savedUser);

      setUser(user);
      setName(user?.name || "");
      setEmail(user?.email || "");
    }
  }, []);
  const askAI = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          name: user?.name,
          email: user?.email,
        }),
      });

      const data = await response.json();

      setAnswer(data.answer);
    } catch (error) {
      console.error(error);
      setAnswer("Failed to get AI response");
    }
  };
  const submitIssue = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/report-issue", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          issue_type: issueType,
          message,
        }),
      });

      const data = await response.json();

      alert(data.message);
    } catch (error) {
      alert("Failed to submit issue");
    }
  };

  return (
    <div className="space-y-8 p-6">
      <div>
        <h1 className="text-4xl font-bold">Support Center</h1>
        <p className="text-muted-foreground">
          Get help with AgriSense Smart Agriculture
        </p>
      </div>

      {/* Contact Section */}

      <div className="border rounded-lg p-5">
        <h2 className="text-2xl font-semibold mb-4">Contact Support</h2>

        <p>📧 rahulkumar8507011@gmail.com</p>
        <p>📞 +91 9588316030</p>
        <p>💬 WhatsApp: +91 9588306030</p>
        {user && (
          <div className="mt-4 rounded-lg border border-slate-700 bg-slate-900 p-4">
            <p>
              <strong>Name:</strong> {user?.name || "N/A"}
            </p>

            <p>
              <strong>Email:</strong> {user?.email || "N/A"}
            </p>
          </div>
        )}
      </div>

      {/* Report Issue */}

      <div className="border rounded-lg p-5">
        <h2 className="text-2xl font-semibold mb-4">📝 Report Issue</h2>

        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            submitIssue();
          }}
        >
          <input
            type="text"
            value={name || ""}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-3 rounded"
          />

          <input
            type="email"
            value={email || ""}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-3 rounded"
          />

          <select
            value={issueType || "Login Problem"}
            onChange={(e) => setIssueType(e.target.value)}
            className="w-full border p-3 rounded"
          >
            <option>Login Problem</option>
            <option>Disease Detection Error</option>
            <option>PDF Download Issue</option>
            <option>Other</option>
          </select>

          <textarea
            rows={5}
            value={message || ""}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border p-3 rounded"
          />

          <button
            type="submit"
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            Submit Issue
          </button>
        </form>
      </div>
    </div>
  );
}
