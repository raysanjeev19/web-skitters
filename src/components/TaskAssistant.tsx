"use client";

import { useState, useRef } from "react";

interface TaskAssistantProps {
  addTask: (task: any) => void;
}

export default function TaskAssistant({ addTask }: TaskAssistantProps) {
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false); // 🔄 voice or text reply

  const recognitionRef = useRef<any>(null);

  // 🎤 Start Speech Recognition
  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("SpeechRecognition not supported");

    const recognition = new SpeechRecognition();
    recognition.lang = "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      handleUserMessage(transcript);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  // 🔊 Speak (if voice mode enabled)
  const speak = (text: string) => {
    if (!voiceMode) return;
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "hi-IN";
    synth.speak(utter);
  };

  // Handle input
  const handleUserMessage = async (text: string) => {
    setMessages((prev) => [...prev, { sender: "user", text }]);

    // Special commands
    if (/talk to me in voice/i.test(text)) {
      setVoiceMode(true);
      const reply = "Okay, ab main tumse voice mein baat karunga.";
      setMessages((prev) => [...prev, { sender: "assistant", text: reply }]);
      speak(reply);
      return;
    }
    if (/talk to me in message/i.test(text)) {
      setVoiceMode(false);
      const reply = "Thik hai, ab main sirf message mein reply karunga.";
      setMessages((prev) => [...prev, { sender: "assistant", text: reply }]);
      return;
    }

    // Detect if user is adding a task
    const isTask = /(remind|add task|schedule|yaad)/i.test(text);

    const res = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, mode: isTask ? "task" : "chat" }),
    });

    let data: any = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }

    if (isTask && data.task?.title) {
      addTask(data.task);
      const reply = `Task added: ${data.task.title} ${
        data.task.date ? "on " + data.task.date : ""
      } ${data.task.time ? "at " + data.task.time : ""}`;
      setMessages((prev) => [...prev, { sender: "assistant", text: reply }]);
      speak(reply);
    } else {
      const reply = data.reply || "Sorry, mujhe samajh nahi aaya.";
      setMessages((prev) => [...prev, { sender: "assistant", text: reply }]);
      speak(reply);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleUserMessage(input.trim());
    setInput("");
  };

  return (
    <div className="fixed bottom-5 left-5 z-50">
      {/* Floating Button */}
      <button
        className="p-4 bg-blue-600 text-white rounded-full shadow-lg hover:scale-110 transition"
        onClick={() => setOpen(!open)}
      >
        💬
      </button>

      {open && (
        <div className="absolute bottom-16 left-0 w-80 bg-white shadow-xl rounded-2xl p-4">
          {/* Chat Messages */}
          <div className="h-64 overflow-y-auto mb-3 space-y-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg ${
                  msg.sender === "user"
                    ? "bg-blue-100 text-right"
                    : "bg-gray-100 text-left"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input Box */}
          <form onSubmit={handleSubmit} className="flex">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border rounded-lg px-2 py-1 mr-2"
              placeholder="Type a message..."
            />
            <button
              type="submit"
              className="px-3 py-1 bg-blue-600 text-white rounded-lg"
            >
              ➤
            </button>
            {/* 🎤 Mic Button */}
            <button
              type="button"
              onClick={startListening}
              className="ml-2 px-3 py-1 bg-red-500 text-white rounded-lg"
            >
              🎤
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
