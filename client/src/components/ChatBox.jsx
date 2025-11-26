import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { dummyChats } from "../assets/assets";

function ChatBox() {
  const { listing, isOpen, chatId } = useSelector((state) => state.chat);

  const user = { id: "user_2" };

  const [chat, setChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessages, setNewMessages] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  const fetchChat = async () => {
    setChat(dummyChats[0]);
    setMessages(dummyChats[0].messages);
    setIsLoading(false);
  };

  useEffect(() => {
    if (listing) {
      fetchChat();
    }
  }, [listing]);

  return <div className="fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-100 flex items-center justify-center sm:p-4">
    <div className="bg-white sm:rounded-lg shadow-2xl w-full max-w-2xl h-screen sm:h-[600px] flex flex-col">
        

    </div>


  </div>;
}

export default ChatBox;
