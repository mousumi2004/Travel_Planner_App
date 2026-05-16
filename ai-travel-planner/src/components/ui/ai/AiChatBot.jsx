import { useState, useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { sendChatMessage } from "../../../service/geminiChat";
import { BsChatDotsFill } from "react-icons/bs";

const AiChatBot = ({ tripData }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm your AI travel assistant ✈️ Ask me anything about your trip.",
    },
  ]);

  const chatRef = useRef(null);

  const handleSend = async (message) => {
    const userMsg = { role: "user", text: message };
    setMessages((prev) => [...prev, userMsg]);

    setLoading(true);

    const aiReply = await sendChatMessage(message, tripData);

    const botMsg = { role: "bot", text: aiReply };

    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };

  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-8 right-8 bg-[#1fa2da] text-white p-5 text-2xl rounded-full shadow-lg
          hover:scale-110 hover:shadow-2xl hover:ring-4 hover:ring-[#73d3fc] hover:bg-[#2e9fbe]
          transition-all duration-300"
        >
          <BsChatDotsFill />
        </button>
        
      )}
    
      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-8 right-8 w-[360px] h-[500px] bg-white shadow-2xl rounded-2xl flex flex-col border border-gray-200">

          {/* Header */}
          <div className="flex justify-between items-center bg-[#35b6ed] text-white px-4 py-3 rounded-t-2xl">

            <span className="font-semibold">
              ✈️ AI Travel Assistant
            </span>

            <button
              onClick={() => setOpen(false)}
              className="text-white text-lg font-bold hover:opacity-80"
            >
              ✕
            </button>

          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin"
          >
            {messages.map((msg, index) => (
              <ChatMessage key={index} role={msg.role} text={msg.text} />
            ))}

            {loading && (
              <div className="text-gray-500 text-sm">
                AI is thinking...
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t">
            <ChatInput onSend={handleSend} />
          </div>

        </div>
      )}
    </>
  );
};

export default AiChatBot;