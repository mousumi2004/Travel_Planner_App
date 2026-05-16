const ChatMessage = ({ role, text }) => {
  return (
    <div
      className={`flex ${
        role === "user" ? "justify-end" : "justify-start"
      } mb-2`}
    >
      <div
        className={`px-4 py-2 rounded-xl max-w-[70%] text-sm ${
          role === "user"
            ? "bg-[#35b6ed] text-white"
            : "bg-gray-200 text-gray-800"
        }`}
      >
        {text}
      </div>
    </div>
  );
};

export default ChatMessage;