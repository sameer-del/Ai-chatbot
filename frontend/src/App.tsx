import React, { useState } from "react";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import axios from "axios";
interface message {
  text: string;
  isUser: boolean;
}

const App = () => {
  const [message, setMessage] = useState<message[]>([]);
  const [loading, setLoading] = useState(false);

  const responseSubmit = async (input: string) => {
    setMessage((prev) => [...prev, { text: input, isUser: true }]);

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:5000/api/chat", {
        message: input,
      });
      setMessage((prev) => [
        ...prev,
        { text: response.data.reply, isUser: false },
      ]);
    } catch (error) {
      console.log(error);
      setMessage((prev) => [
        ...prev,
        { text: "error getting ", isUser: false },
      ]);
    } finally {
      setLoading(false);
    }
  };
  console.log(message);

  return (
    <div className="w-full h-[100vh]  bg-black/90 flex flex-col  py-2 ">
      <h1 className="text-[22px] text-white font-bold capitalize font-serif py-2 px-10">
        customer support
      </h1>
      <div className=" w-full max-w-[65%] mx-auto   rounded h-full  py-3 relative">
        {message.map((msg, idx) => (
          <ChatMessage key={idx} text={msg.text} isUser={msg.isUser} />
        ))}
        {loading && <ChatMessage text="..." isUser={false} loading />}
        <ChatInput onsend={responseSubmit} />
      </div>
    </div>
  );
};

export default App;
