import React, { useState } from "react";
import { BoardCategory } from "./types";

const COLORS = [
  "#57CAFF", // Blue
  "#CCF6C5", // Light Green
  "#34A853", // Dark Green
  "#5CDB6D", // Green
  "#F9AB00", // Dark Yellow
  "#FFD427", // Yellow
  "#FBE3A2", // Light Yellow
  "#EA4335", // Red
  "#FF7DAF", // Pink
  "#F8D8D8", // Light Pink
  "#D2F0F8", // Light Blue
];

interface AddPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: BoardCategory;
  onSubmit: (title: string, body: string, author: string, color: string) => Promise<void>;
}

export default function AddPostModal({ isOpen, onClose, activeTab, onSubmit }: AddPostModalProps) {
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newPostColor, setNewPostColor] = useState(COLORS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!newTitle.trim() || !newBody.trim()) {
      alert("Title and Body are required!");
      return;
    }
    setIsSubmitting(true);
    await onSubmit(newTitle, newBody, newAuthor, newPostColor);
    setIsSubmitting(false);
    
    // Clear form
    setNewTitle("");
    setNewBody("");
    setNewAuthor("");
    setNewPostColor(COLORS[0]);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-10 bg-black/40 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-[1100px] flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16 relative my-auto">
        <button onClick={onClose} className="absolute top-0 right-0 lg:-top-12 lg:-right-8 text-5xl font-bold text-black lg:text-white drop-shadow-md z-[110] hover:scale-110 transition-transform">&times;</button>

        {/* Left Panel: Floating Preview Sticky Note */}
        <div className="w-full max-w-[350px] lg:max-w-[45%] flex flex-col relative pt-8 lg:pt-8 mt-12 lg:mt-0 mx-auto">
          <div className="absolute top-0 left-6 bg-[#D9D9D9] border-[1.5px] border-black rounded-full px-8 py-1 text-2xl z-20 font-sans">
            Preview
          </div>

          <div className="w-full aspect-square p-8 shadow-lg flex flex-col justify-between relative mt-4 lg:mt-0" style={{ backgroundColor: newPostColor || '#C2F0C2' }}>
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-[#EA4335] rounded-full border-2 border-black shadow-[0px_4px_4px_rgba(0,0,0,0.25)] z-10">
              <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-full opacity-60" />
            </div>

            <div className="mt-4 overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-4 sm:mb-6">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans uppercase break-words text-black leading-tight tracking-tight">{newTitle || "TITLE"}</h2>
                <span className="text-sm sm:text-xl italic opacity-70 text-black">date (mm/dd/yy)</span>
              </div>
              <p className="text-[16px] sm:text-[22px] font-sans leading-snug break-words text-black line-clamp-4">
                {newBody || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua..."}
              </p>
            </div>
            <div className="text-right font-bold text-2xl font-sans uppercase text-black mt-4">
              -{newAuthor || "AUTHOR"}
            </div>
          </div>
        </div>

        {/* Right Panel: Form Box & Action Buttons */}
        <div className="w-full lg:w-[55%] flex flex-col gap-4">
          <div className="bg-[#D9D9D9] border-[3px] border-black rounded-[30px] p-6 lg:p-8 flex flex-col gap-5">
            <div>
              <label className="font-sans font-bold text-2xl block mb-2 text-black">TITLE* (Max 12 chars)</label>
              <input type="text" maxLength={12} value={newTitle} onChange={e => setNewTitle(e.target.value)} className="w-full border-2 border-black rounded-full px-5 py-3 text-xl italic outline-none text-black bg-white" placeholder="This is the thumbnail text" />
            </div>

            <div>
              <label className="font-sans font-bold text-2xl block mb-2 text-black">Body*</label>
              <textarea value={newBody} onChange={e => setNewBody(e.target.value)} className="w-full border-2 border-black rounded-[20px] px-5 py-4 text-xl outline-none h-40 lg:h-48 resize-none text-black bg-white" placeholder="Lorem ipsum dolor sit amet..." />
            </div>

            <div>
              <label className="font-sans font-bold text-2xl block mb-2 text-black">Author</label>
              <input type="text" value={newAuthor} onChange={e => setNewAuthor(e.target.value)} className="w-full border-2 border-black rounded-full px-5 py-3 text-xl italic outline-none text-black bg-white" placeholder="Written by? (Can be Anonymous)" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
              <label className="font-sans font-bold text-xl sm:text-2xl uppercase text-black">COLOR</label>
              <div className="flex gap-2 bg-white border-2 border-black rounded-full px-4 py-2 items-center flex-wrap">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setNewPostColor(c)}
                    className={`w-6 h-6 rounded-full border border-black transition-transform ${newPostColor === c ? 'scale-125 ring-2 ring-black' : 'hover:scale-110'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 opacity-50">
              <label className="font-sans font-bold text-xl sm:text-2xl text-black whitespace-nowrap">Category/Section</label>
              <select disabled value={activeTab} className="border-2 border-black rounded-full px-4 py-2 text-lg outline-none bg-gray-200 italic flex-1 text-black cursor-not-allowed">
                <option value="Board 1">School Related (TAB 1)</option>
                <option value="Board 2">Events (TAB 2)</option>
                <option value="Board 3">Others (TAB 3)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-between items-center gap-4">
            <button onClick={onClose} className="bg-[#FF4D4D] border-2 border-black rounded-[20px] w-24 h-14 flex items-center justify-center hover:scale-105 transition-transform">
              <img src="/freedom_board/trash.png" alt="Trash" className="w-6 h-6 object-contain" />
            </button>
            <button className="bg-[#FF9800] border-2 border-black rounded-[20px] w-24 h-14 flex items-center justify-center hover:scale-105 transition-transform">
              <img src="/freedom_board/edit.png" alt="Edit" className="w-6 h-6 object-contain" />
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-[#4285F4] border-2 border-black rounded-[20px] flex-1 h-14 flex items-center justify-center text-white font-bold text-2xl tracking-widest hover:scale-105 disabled:opacity-50 transition-transform"
            >
              {isSubmitting ? "POSTING..." : "POST +"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
