"use client";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [btnText, setBtnText] = useState("Summarize Text");

  const handleTextChange = (event) => {
    setText(event.target.value);
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(text);
    setBtnText("Summarizing...");
  }

  return (
    <main className="flex justify-center h-full bg-linear-to-bl from-violet-500 to-fuchsia-500 items-center min-h-screen">
      <div className="rounded-lg drop-shadow-md p-4 bg-white">
        <h1 className="text-2xl font-semibold text-center py-2">Ai Text Summarize</h1>
        <form onSubmit={handleSubmit}>
          <textarea placeholder="Enter text to summarize" className="w-full h-40 border rounded-lg p-2" autoComplete="off" value={text} onChange={(event) => handleTextChange(event)}></textarea>
          <div className="flex justify-center item-center gap-4">
            <select className="border rounded-lg py-2 px-4">
              <option value="short">Short Summary</option>
              <option value="detailed">Detailed Summary</option>
              <option value="bullet">Bullet Points</option>
            </select>
            <button type="submit" className="bg-blue-600 text-white border rounded-lg py-2 px-4">{btnText}</button>
          </div>
        </form>
        <div className="border rounded-lg mt-2 p-2">
          <h2 className="font-bold">Summary:</h2>
          <p>This is where the summarized text will appear after submission.</p>
          
        </div>
      </div>
    </main>







  );
}
