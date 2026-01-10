import { useState } from "react";
import bg from "./assets/bg.jpg";

export default function ChatUI() {
  const [messages,setMessages] = useState([
  { id: 1, text: "Hi, I want emotional support", sender: "user" },
  { id: 2, text: "I'm here for you. What’s been weighing on your mind? I'm here for you. What’s been weighing on your mind? I'm here for you. What’s been weighing on your mind?b I'm here for you. What’s been weighing on your mind?", sender: "bot" },

  { id: 3, text: "I feel anxious most of the time", sender: "user" },
  { id: 4, text: "That sounds really difficult. When did these feelings start?", sender: "bot" },

  { id: 5, text: "A few months ago, after a lot of pressure at work", sender: "user" },
  { id: 6, text: "Work pressure can be overwhelming. Are you getting enough rest?", sender: "bot" },

  { id: 7, text: "Not really, my sleep is very irregular", sender: "user" },
  { id: 8, text: "Sleep plays a big role in emotional health. Have you noticed any patterns?", sender: "bot" },

  { id: 9, text: "I overthink a lot at night", sender: "user" },
  { id: 10, text: "Overthinking can drain your energy. Would you like to try a calming exercise?", sender: "bot" },

  { id: 11, text: "Yes, that might help", sender: "user" },
  { id: 12, text: "Take a slow breath in for 4 seconds, hold for 4, and breathe out for 6.", sender: "bot" },

  { id: 13, text: "That feels a bit relaxing", sender: "user" },
  { id: 14, text: "I'm glad to hear that. Small steps can make a big difference.", sender: "bot" },

  { id: 15, text: "I just want to feel normal again", sender: "user" },
  { id: 16, text: "Wanting to feel better shows strength. You're not alone in this.", sender: "bot" },

  { id: 17, text: "Thank you for listening", sender: "user" },
  { id: 18, text: "Anytime. I'm here whenever you need to talk.", sender: "bot" },

  { id: 19, text: "That means a lot to me", sender: "user" },
  { id: 20, text: "You matter, and your feelings are valid 💙", sender: "bot" },
]);
const [input,setInput] = useState("");
  
  const sendMessage = () => {
    if(!input.trim()) return;
   setMessages([...messages,
   {id:Date.now(),text:input,sender:"user"}
   ])
   setInput("");
  }
  
  
  const MessageBubble = ({text,sender}) =>{
    const isUser = sender === "user";
    return(
      <div
      className={` flex my-2 w-full px-3 ${ isUser ? "justify-end" : "justify-start"}`}>
        <div className={`max-w-[75%] px-4 py-2 text-sm 
          glass-card text-gray-700
          transition-transform duration-200 hover:scale-[1.02] ${isUser
            ? "rounded-2xl rounded-br-sm text-right"
            : "rounded-2xl rounded-bl-sm text-left"}`}>{text}</div>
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
          <input className="bg-transparent border-none outline-none focus:outline-none "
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