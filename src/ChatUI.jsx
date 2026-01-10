import { useState } from "react";
import bg from "./assets/bg.jpg";
import ReactMarkdown from "react-markdown";


export default function ChatUI() {
  const [messages,setMessages] = useState([]);
const [input,setInput] = useState("");
  
  const fetchBotReply = async (userText) => {
  const res = await fetch("http://localhost:3000/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt: userText }),
  });

  return res.json();
};

  const sendMessage = () => {
  if (!input.trim()) return;

  const userText = input;

  // 1️⃣ Add user message
  setMessages(prev => [
    ...prev,
    { id: Date.now(), text: userText, sender: "user" }
  ]);

  // 2️⃣ Clear input immediately
  setInput("");

  // 3️⃣ Fetch bot reply
  fetchBotReply(userText).then(data => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          text: data.output || "I'm here with you.",
          sender: "bot",
        },
      ]);
    }).catch(err => {
      console.error("Error", err);
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 2,
          text: "Sorry, I’m having trouble responding right now.",
          sender: "bot",
        },
      ]);
    });
};
  
  
  const MessageBubble = ({text,sender}) =>{
    const isUser = sender === "user";
    return(
      <div
      className={` flex my-2 w-full px-3 ${ isUser ? "justify-end" : "justify-start"}`}>
        <div className={`max-w-[99%] px-4 py-2 text-sm 
          glass-card text-gray-700
          transition-transform duration-200  ${isUser
            ? "rounded-2xl rounded-br-sm text-right"
            : "rounded-2xl rounded-bl-sm text-left"}`}><ReactMarkdown>{text}</ReactMarkdown></div>
      </div>
      )
  }
  
  return (
   <>
     <div  style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
      }}
      className="flex justify-center max-w-[100vw] flex-col">
       <header className=" z-10 fixed top-0 p-1.5 bg-transparent min-w-[100vw] flex justify-center">
         <h2 className="glass-card p-2 
         pl-7 pr-7 font-semibold font-serif text-gray-700"> HEAL  ✦  TALK</h2>
       </header>
      {/* Main Chat Area */}
      <main className="flex-1 pt-14 pb-20 bg-transparent overflow-y-auto min-w-[100vw] min-h-screen">
        
        {/* messages go here */}
        {messages.map((msg) =>(
          <MessageBubble
          key={msg.id}
          text={msg.text}
          sender={msg.sender}/>
        ))}
      </main>
       <footer className="bg-transparent flex justify-center fixed bottom-0 min-w-[100vw]">
         <div className="p-3 flex gap-3">
          <div className="rounded-3xl flex p-3 glass-card ">
          <input className="text-gray-600 bg-transparent border-none outline-none focus:outline-none "
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Let's Talk"/>
          </div>
           <button className=" glass-card rounded-3xl text-gray-500 transition-transform duration-300 hover:scale-110"
           onClick={sendMessage}>Send</button>
         </div>
       </footer>
     </div>
   </>
  )
}