import { useState } from "react";

export default function ChatUI() {
  

  return (
   <>
     <div className="flex justify-center max-w-[100vw] flex-col">
       <header className=" fixed top-0 p-1.5 bg-white min-w-[100vw] flex justify-center">
         <h2 className="text-xl font-serif font-semibold text-black"> HEAL  ✦  TALK</h2>
       </header>
      {/* Main Chat Area */}
      <main className="flex-1 pt-14 pb-20 bg-gray-300 overflow-y-auto min-w-[100vw] min-h-screen">
        
        {/* messages go here */}
      </main>
       <footer className="bg-white flex justify-center fixed bottom-0 min-w-[100vw]">
         <div className="p-3 flex gap-3">
          <div className="rounded-3xl flex p-3 bg-black">
          <input className="bg-transparent border-none outline-none focus:outline-none "
          placeholder="Let's Talk..."/>
          </div>
           <button className="rounded-3xl">Send</button>
         </div>
       </footer>
     </div>
   </>
  )
}