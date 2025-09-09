import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

interface chatInputProps {
  onsend: (message: string) => void;
}

const ChatInput = ({ onsend }) => {
  const [input, setInput] = useState("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onsend(input);
    setInput("");
  };
  return (
    <div className=" absolute bottom-0 w-full">
      <form onSubmit={handleSubmit} className="flex justify-center items-center">
        <div className="flex w-full rounded-xl justify-center items-center  bg-zinc-600/15 backdrop-blur-md ">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="How can my customer support helps ?"
          className="px-5 py-5 w-[100%] rounded-t-xl  bg-transparent  outline-none border-none text-white "
        />
        <button type="submit" className="px-3 bg-white rounded-full  py-3 mr-3">
          <FaPaperPlane />
        </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;
