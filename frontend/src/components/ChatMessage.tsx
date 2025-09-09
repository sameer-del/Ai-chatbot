import React from "react";

const ChatMessage = ({ text, isUser, loading }) => {
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4 `}>
      <div
        className={`max-w-xs px-4 py-2 rounded-lg ${
          isUser ? "bg-gray-600 text-white" : "bg-black/15    text-white"
        }`}
      >
        {loading ? (
          <span className="animate-pulse">Typing...</span> // loader effect
        ) : (
          text
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
