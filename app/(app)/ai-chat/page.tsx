"use client";

import jsPDF from "jspdf";
import { useState, useEffect, useRef } from "react";
import { Mic } from "lucide-react";
export default function AIChatPage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello 👋 I am Agri AI. Ask me anything about crops, diseases, irrigation, fertilizer, or weather.",
    },
  ]);
  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Agri AI Chat History", 20, 20);

    let y = 35;

    messages.forEach((msg: any) => {
      const text = `${msg.role.toUpperCase()}: ${msg.text}`.replace(
        /🌱|💧|🍅|👋|🌾/g,
        "",
      );

      const lines = doc.splitTextToSize(text, 170);

      doc.text(lines, 20, y);

      y += lines.length * 8;

      if (y > 260) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save("agri-ai-chat.pdf");
  };
  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    setListening(true);

    recognition.onresult = (event: any) => {
      setMessage(event.results[0][0].transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };
  const suggestions = [
    "🌱 Best fertilizer for wheat?",
    "💧 How often should I irrigate rice?",
    "🍅 Tomato leaf disease treatment?",
    "🌾 Improve soil fertility naturally?",
  ];
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);
  useEffect(() => {
    const saved = localStorage.getItem("agri-chat");

    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);
  useEffect(() => {
    if (!image) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: `📷 Image uploaded: ${image.name}`,
      },
    ]);
  }, [image]);
  useEffect(() => {
    localStorage.setItem("agri-chat", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage,
      }),
    });

    const data = await res.json();
    setLoading(false);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: data.reply,
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-5xl font-bold text-white">AI Farming Assistant</h1>

        <button
          onClick={exportPDF}
          className="rounded-xl bg-blue-600 px-4 py-2 text-white"
        >
          Export PDF
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("agri-chat");

            setMessages([
              {
                role: "assistant",
                text: "Hello 👋 I am Agri AI. Ask me anything about crops, diseases, irrigation, fertilizer, or weather.",
              },
            ]);
          }}
          className="rounded-xl bg-red-600 px-4 py-2 text-white"
        >
          Clear Chat
        </button>
      </div>

      <p className="text-slate-400">
        Ask questions about crops, diseases, irrigation, weather and farming.
      </p>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <div className="h-[500px] space-y-4 overflow-y-auto">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-[80%] rounded-2xl p-4 ${
                msg.role === "user"
                  ? "ml-auto bg-green-600 text-white"
                  : "bg-slate-800 text-white"
              }`}
            >
              {msg.text}
              {loading && (
                <div className="rounded-2xl bg-slate-800 p-4 text-white">
                  🌱 Agri AI is typing...
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((question, index) => (
            <button
              key={index}
              onClick={() => setMessage(question)}
              className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white hover:bg-slate-700"
            >
              {question}
            </button>
          ))}
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (file) {
              setImage(file);
              setPreview(URL.createObjectURL(file));
            }
          }}
          className="text-white"
        />
        {preview && (
          <div className="mt-4">
            <img
              src={preview}
              alt="Leaf Preview"
              className="h-48 w-48 rounded-xl border border-slate-700 object-cover"
            />
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Ask about farming..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-900 p-3"
          />
          <button
            onClick={startListening}
            className={`rounded-xl px-4 py-3 text-white ${
              listening ? "bg-red-600" : "bg-slate-700"
            }`}
          >
            <Mic size={18} />
          </button>

          <button
            onClick={sendMessage}
            className="rounded-xl bg-green-600 px-6 py-3 text-white"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
