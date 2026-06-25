import React from "react";
import { Post, Reply } from "./types";

interface ViewPostModalProps {
  post: Post | null;
  onClose: () => void;
  likedPosts: Set<string>;
  onLikePost: () => Promise<void>;
  showReplies: boolean;
  onToggleReplies: () => Promise<void>;
  isRepliesLoading: boolean;
  replies: Reply[];
  likedReplies: Set<string>;
  onLikeReply: (replyId: string) => Promise<void>;
  newReplyText: string;
  setNewReplyText: (text: string) => void;
  isReplying: boolean;
  onReplySubmit: (e: React.FormEvent) => Promise<void>;
}

export default function ViewPostModal({
  post,
  onClose,
  likedPosts,
  onLikePost,
  showReplies,
  onToggleReplies,
  isRepliesLoading,
  replies,
  likedReplies,
  onLikeReply,
  newReplyText,
  setNewReplyText,
  isReplying,
  onReplySubmit
}: ViewPostModalProps) {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/20 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="relative flex items-center gap-12" onClick={e => e.stopPropagation()}>
        <div className="relative">
          <div className="absolute -top-10 left-6 bg-[#D9D9D9] border-[1.5px] border-black rounded-full px-8 py-1 text-2xl z-20 font-sans shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            Viewing
          </div>

          <div className="w-[350px] md:w-[450px] lg:w-[500px] aspect-square p-8 shadow-2xl flex flex-col justify-between relative mt-4 lg:mt-0" style={{ backgroundColor: post.color }}>
            <div>
              <div className="flex items-baseline gap-3 mb-6">
                <h2 className="text-4xl lg:text-5xl font-bold font-sans uppercase break-words text-black leading-tight tracking-tight">
                  {post.title}
                </h2>
                <span className="text-lg lg:text-xl italic opacity-70 text-black">
                  {post.created_at ? new Date(post.created_at).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit' }) : "date (mm/dd/yy)"}
                </span>
              </div>
              <p className="text-xl lg:text-[22px] font-sans leading-snug break-words text-black whitespace-pre-wrap overflow-y-auto max-h-[250px] pr-2 custom-scrollbar">
                {post.body}
              </p>
            </div>
            <div className="text-right font-bold text-xl lg:text-2xl font-sans uppercase text-black mt-4">
              -{post.author}
            </div>
          </div>

          <div className={`absolute -right-10 top-1/2 -translate-y-1/2 border-[1.5px] border-black rounded-full flex flex-col items-center py-4 px-3 gap-4 z-10 transition-colors ${showReplies ? 'bg-[#D9D9D9]' : 'bg-white/40 backdrop-blur-sm'}`}>
            <button className="hover:scale-110 transition-transform relative" onClick={onLikePost}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill={likedPosts.has(post.id) ? "#FF4D4D" : "none"} stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <div className="absolute -bottom-2 -right-2 bg-[#FFA500] text-[10px] font-bold border border-black rounded-full px-1.5 min-w-[18px] text-center">
                {post.likes || 0}
              </div>
            </button>
            <div className="w-full h-[1.5px] bg-black opacity-30"></div>
            <button className="hover:scale-110 transition-transform" onClick={onToggleReplies}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill={showReplies ? "#555" : "none"} stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </button>
          </div>
        </div>

        {showReplies && (
          <div className="flex flex-col h-[500px] w-[350px] lg:w-[450px] relative ml-6">
            <div className="absolute -top-10 left-0 bg-[#D9D9D9] border-[1.5px] border-black rounded-full px-8 py-1 text-2xl z-20 font-sans shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              Replies
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col gap-4 pr-4 custom-scrollbar mb-6 pt-4 relative">
              {isRepliesLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/50 z-10">
                  <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
              {replies.map(reply => (
                <div key={reply.reply_id} className="bg-[#FFEAA7] p-5 shadow-sm border border-black/10 relative">
                  <div className="italic text-black/70 mb-2 font-sans text-lg">Reply by {reply.is_author_hidden ? "Anonymous" : (reply.content?.author || "Anon_User01")}</div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1">↳</span>
                    <p className="font-sans text-black text-lg leading-snug">
                      {reply.content?.text || ""}
                    </p>
                  </div>
                  <button
                    onClick={() => onLikeReply(reply.reply_id)}
                    className="absolute bottom-3 right-3 bg-[#FFA500] border border-black rounded-full px-3 py-0.5 text-sm font-bold flex items-center gap-1 hover:scale-110 transition-transform"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill={likedReplies.has(reply.reply_id) ? "#FF4D4D" : "none"} stroke="black" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    {reply.likes || 0}
                  </button>
                </div>
              ))}
              {replies.length === 0 && (
                <div className="text-white/70 italic text-center mt-10">No replies yet. Be the first!</div>
              )}
            </div>

            <form onSubmit={onReplySubmit} className="relative w-full">
              <input
                type="text"
                value={newReplyText}
                onChange={e => setNewReplyText(e.target.value)}
                placeholder="Reply to this note"
                className="w-full bg-white border border-black rounded-full py-3 pl-10 pr-4 text-black outline-none shadow-sm italic placeholder-black/50"
                disabled={isReplying}
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40">
                ↳
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
