"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { supabase } from "../../utils/supabase/client";
import { BoardCategory, Post, Reply } from "./components/types";
import AddPostModal from "./components/AddPostModal";
import ViewPostModal from "./components/ViewPostModal";

export default function FreedomBoardPage() {
  const [activeTab, setActiveTab] = useState<BoardCategory>("Board 1");
  const [posts, setPosts] = useState<Post[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const [replies, setReplies] = useState<Reply[]>([]);
  const [showReplies, setShowReplies] = useState(false);
  const [newReplyText, setNewReplyText] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [likedReplies, setLikedReplies] = useState<Set<string>>(new Set());
  const [interactions, setInteractions] = useState<Record<string, number>>({});
  
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRepliesLoading, setIsRepliesLoading] = useState(false);

  const fetchPosts = async () => {
    setIsLoading(true);
    const { data, error } = await supabase.from('Posts').select('*').order('created_at', { ascending: true });
    if (data && !error) {
      setPosts(data as Post[]);
    }

    const { data: repliesData } = await supabase.from('Replies').select('post_id, likes');
    if (repliesData) {
      const counts: Record<string, number> = {};
      repliesData.forEach((r: any) => {
        counts[String(r.post_id)] = (counts[String(r.post_id)] || 0) + 1 + (r.likes || 0);
      });
      setInteractions(counts);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setCurrentUser(data.user);
    });
    fetchPosts();
  }, []);

  const handlePostSubmit = async (newTitle: string, newBody: string, newAuthor: string, newPostColor: string) => {
    const QUOTA = 20;
    const board1Count = posts.filter(p => p.category === "Board 1").length;
    const board2Count = posts.filter(p => p.category === "Board 2").length;

    let targetCategory = "Board 1";
    if (board1Count >= QUOTA) {
      if (board2Count >= QUOTA) {
        targetCategory = "Board 3";
      } else {
        targetCategory = "Board 2";
      }
    }

    const rotation = Math.floor(Math.random() * 31) - 15;
    
    let x_pos = 0;
    let y_pos = 0;
    let attempts = 0;
    let isSafe = false;

    while (!isSafe && attempts < 100) {
      x_pos = Math.floor(Math.random() * 71) + 10;
      y_pos = Math.floor(Math.random() * 71) + 10;
      isSafe = true;

      for (const p of posts) {
        if (p.category === targetCategory) {
          if (Math.abs(p.x_pos - x_pos) < 12 && Math.abs(p.y_pos - y_pos) < 15) {
            isSafe = false;
            break;
          }
        }
      }
      attempts++;
    }

    const newAuthorFinal = newAuthor || currentUser?.user_metadata?.username || currentUser?.email?.split('@')[0] || "Anonymous";

    const tempId = "temp-" + Date.now();
    const optimisticPost: Post = {
      id: tempId,
      title: newTitle,
      body: newBody,
      author: newAuthorFinal,
      color: newPostColor,
      category: targetCategory,
      rotation,
      x_pos,
      y_pos,
      created_at: new Date().toISOString(),
      likes: 0
    };

    setPosts(prev => [...prev, optimisticPost]);
    setIsAddModalOpen(false);

    try {
      const { data, error } = await supabase.from('Posts').insert([{
        title: optimisticPost.title,
        body: optimisticPost.body,
        author: optimisticPost.author,
        color: optimisticPost.color,
        category: optimisticPost.category,
        rotation: optimisticPost.rotation,
        x_pos: optimisticPost.x_pos,
        y_pos: optimisticPost.y_pos,
        likes: 0,
        user_id: currentUser?.id
      }]).select();

      if (error) throw error;

      if (data && data.length > 0) {
        setPosts(prev => prev.map(p => p.id === tempId ? (data[0] as Post) : p));
      }
    } catch (err: any) {
      console.error(err);
      setPosts(prev => prev.filter(p => p.id !== tempId));
      alert("Failed to post: " + (err.message || "Unknown error"));
    }
  };

  const handleToggleReplies = async () => {
    if (!showReplies && selectedPost) {
      setShowReplies(true);
      setIsRepliesLoading(true);
      try {
        const { data, error } = await supabase.from('Replies').select('*').eq('post_id', selectedPost.id).order('created_at', { ascending: true });
        if (error) throw error;
        setReplies(data || []);
      } catch (err) {
        console.error("Failed to fetch replies", err);
      }
      setIsRepliesLoading(false);
    } else {
      setShowReplies(false);
    }
  };

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReplyText.trim() || !selectedPost) return;

    setIsReplying(true);
    
    const newAuthorFinal = currentUser?.user_metadata?.username || currentUser?.email?.split('@')[0] || "Anon_User01";
    
    const tempId = "temp-" + Date.now();
    const optimisticReply: Reply = {
      reply_id: tempId,
      post_id: selectedPost.id,
      content: { 
        text: newReplyText,
        author: newAuthorFinal
      },
      is_author_hidden: false,
      user_id: currentUser?.id,
      likes: 0,
      created_at: new Date().toISOString()
    };
    
    setReplies(prev => [...prev, optimisticReply]);
    setNewReplyText("");
    setIsReplying(false); 

    try {
      const newReplyPayload = {
        post_id: selectedPost.id,
        content: { 
          text: optimisticReply.content.text,
          author: optimisticReply.content.author
        },
        is_author_hidden: false,
        user_id: currentUser?.id,
        likes: 0
      };

      const { data, error } = await supabase.from('Replies').insert([newReplyPayload]).select();
      if (error) throw error;
      
      if (data && data.length > 0) {
        setReplies(prev => prev.map(r => r.reply_id === tempId ? data[0] : r));
      }
    } catch (err: any) {
      console.error(err);
      setReplies(prev => prev.filter(r => r.reply_id !== tempId));
      alert("Failed to send reply: " + (err.message || "Unknown error"));
    }
  };

  const handleLikeReply = async (replyId: string) => {
    const isLiked = likedReplies.has(replyId);

    setLikedReplies(prev => {
      const newSet = new Set(prev);
      if (isLiked) newSet.delete(replyId);
      else newSet.add(replyId);
      return newSet;
    });

    setReplies(prev => prev.map(r =>
      r.reply_id === replyId
        ? { ...r, likes: Math.max(0, (r.likes || 0) + (isLiked ? -1 : 1)) }
        : r
    ));

    try {
      const { data: currentReply } = await supabase.from('Replies').select('likes').eq('reply_id', replyId).single();
      const currentLikes = currentReply?.likes || 0;
      const newLikes = isLiked ? Math.max(0, currentLikes - 1) : currentLikes + 1;
      
      const { error } = await supabase.from('Replies').update({ likes: newLikes }).eq('reply_id', replyId);
      if (error) throw error;
    } catch (err) {
      console.error("Failed to toggle reply like", err);
      setLikedReplies(prev => {
        const newSet = new Set(prev);
        if (isLiked) newSet.add(replyId);
        else newSet.delete(replyId);
        return newSet;
      });
      setReplies(prev => prev.map(r =>
        r.reply_id === replyId
          ? { ...r, likes: Math.max(0, (r.likes || 0) + (isLiked ? 1 : -1)) }
          : r
      ));
    }
  };

  const handleLikePost = async () => {
    if (!selectedPost) return;
    const isLiked = likedPosts.has(selectedPost.id);

    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (isLiked) newSet.delete(selectedPost.id);
      else newSet.add(selectedPost.id);
      return newSet;
    });

    setPosts(prev => prev.map(p =>
      p.id === selectedPost.id
        ? { ...p, likes: Math.max(0, (p.likes || 0) + (isLiked ? -1 : 1)) }
        : p
    ));
    setSelectedPost(prev => prev ? { ...prev, likes: Math.max(0, (prev.likes || 0) + (isLiked ? -1 : 1)) } : prev);

    try {
      const { data: currentPost } = await supabase.from('Posts').select('likes').eq('id', selectedPost.id).single();
      const currentLikes = currentPost?.likes || 0;
      const newLikes = isLiked ? Math.max(0, currentLikes - 1) : currentLikes + 1;
      
      const { error } = await supabase.from('Posts').update({ likes: newLikes }).eq('id', selectedPost.id);
      if (error) throw error;
    } catch (err) {
      console.error("Failed to toggle post like", err);
      setLikedPosts(prev => {
        const newSet = new Set(prev);
        if (isLiked) newSet.add(selectedPost.id);
        else newSet.delete(selectedPost.id);
        return newSet;
      });
      setPosts(prev => prev.map(p =>
        p.id === selectedPost.id
          ? { ...p, likes: Math.max(0, (p.likes || 0) + (isLiked ? 1 : -1)) }
          : p
      ));
      setSelectedPost(prev => prev ? { ...prev, likes: Math.max(0, (prev.likes || 0) + (isLiked ? 1 : -1)) } : prev);
    }
  };

  return (
    <div className="bg-[#F3F3F3] min-h-screen pb-40 overflow-hidden text-black font-[family-name:var(--font-albert-sans)]">
      <div className="relative w-full max-w-[1200px] mx-auto mt-32 lg:mt-40 mb-10 flex justify-center z-10">
        <div className="absolute top-[20%] left-[-5%] w-[35%] aspect-square bg-[#EA4335] rounded-full blur-[80px] lg:blur-[120px] opacity-80 -z-10"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[40%] aspect-square bg-[#4285F4] rounded-full blur-[80px] lg:blur-[120px] opacity-80 -z-10"></div>
        <div className="absolute bottom-[-15%] right-[-5%] w-[40%] aspect-square bg-[#34A853] rounded-full blur-[80px] lg:blur-[120px] opacity-80 -z-10"></div>
        <div className="absolute bottom-[-15%] left-[0%] w-[40%] aspect-square bg-[#F9AB00] rounded-full blur-[80px] lg:blur-[120px] opacity-80 -z-10"></div>

        <img src="/freedom_board/header.png" alt="Freedom Board Header" className="w-full h-auto drop-shadow-2xl relative z-0" />

        <div className="absolute top-[0%] left-[3%] z-20">
          <img src="/freedom_board/miniheader1.png" alt="Freedom Board Text" className="w-[300px] lg:w-[600px] drop-shadow-lg" />
        </div>

        <div className="absolute top-[40%] left-[25%] z-20">
          <p className="text-lg lg:text-[35px] font-medium text-[#131313] leading-tight">
            Something to share, Ka-DEV?<br />&quot;Post-It&quot; Bellow! <span className="text-blue-500 text-2xl lg:text-[40px]">⬇️</span>
          </p>
        </div>

        <div className="absolute bottom-[-1%] right-[2%] z-20">
          <img src="/freedom_board/logoheader.png" alt="GDGoC Mapua Logo" className="w-[400px] lg:w-[350px] drop-shadow-md" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-20 px-4 relative">
        <div className="flex justify-center items-center gap-4 lg:gap-8 mb-10">
          <img src="/freedom_board/left.png" alt="Left Decorator" className="w-12 h-12 lg:w-24 lg:h-24 object-contain drop-shadow-sm" />
          <h2 className="text-center text-4xl lg:text-[64px] font-bold text-black whitespace-nowrap">COMMUNITY HOUSE RULES</h2>
          <img src="/freedom_board/right.png" alt="Right Decorator" className="w-12 h-12 lg:w-24 lg:h-24 object-contain drop-shadow-sm" />
        </div>

        <div className="absolute top-0 left-[10%] w-24 h-24 bg-[#EA4335] opacity-20 blur-xl rounded-full -z-10"></div>
        <div className="absolute top-0 right-[10%] w-24 h-24 bg-[#4285F4] opacity-20 blur-xl rounded-full -z-10"></div>

        <div className="bg-[#FFE7A5] border-4 border-black rounded-[50px] p-10 lg:p-20 shadow-xl relative">
          <ol className="list-decimal list-inside space-y-8 text-xl lg:text-[36px] leading-snug">
            <li><span className="font-bold">Keep it GDG-friendly.</span> Share thoughts, ideas, rants, events, project updates, memes, or shoutouts related to tech, dev life, or our community. This is your space to express yourself!</li>
            <li><span className="font-bold">Be kind, be respectful.</span> No hate speech, No personal attacks, or anything that makes our community feel unsafe. Disagree? That&apos;s cool - just keep it constructive.</li>
            <li><span className="font-bold">No spam or self-promo spam.</span> Sharing your project or event? Awesome! Posting the same thing 10 times or dropping sketchy links? Not awesome.</li>
            <li><span className="font-bold">Keep it SFW.</span> We&apos;re a professional dev community. A little spice is fine, but keep content appropriate for all members.</li>
            <li><span className="font-bold">What happens here, resets here.</span> Posts get wiped every [week/month]. Enjoy the temporary chaos! Screenshots are fine, but don&apos;t use them to harass anyone later.</li>
            <li><span className="font-bold">Report, don&apos;t engage.</span> See something that breaks the rules? Use the report button instead of starting drama in the replies.</li>
          </ol>
        </div>
      </div>

      <div className="relative w-full max-w-[1350px] mx-auto px-4 lg:px-8 mt-20">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-0 px-2 lg:px-6 relative z-10 gap-2 lg:gap-0">
          <div className="flex gap-1 md:gap-2 w-full lg:w-auto overflow-x-auto no-scrollbar pt-2">
            {(["Board 1", "Board 2", "Board 3"] as BoardCategory[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm md:text-xl lg:text-2xl font-bold px-4 md:px-8 lg:px-12 py-2 md:py-3 border-[3px] lg:border-4 border-black border-b-0 rounded-t-xl lg:rounded-t-2xl transition shadow-none transform translate-y-1 whitespace-nowrap flex-1 lg:flex-none ${activeTab === tab
                  ? "bg-[#FFD427] z-20 pb-3 md:pb-4 translate-y-2"
                  : "bg-[#D2F0F8] opacity-80 hover:bg-[#bce6f2] z-10"
                  }`}
              >
                {tab === "Board 1" ? "TAB 1" : tab === "Board 2" ? "TAB 2" : "TAB 3"}
              </button>
            ))}
          </div>

          <div className="flex gap-2 pb-2 self-end lg:self-auto">
            <button className="w-10 h-8 lg:w-12 lg:h-10 bg-[#E6F8E3] border-[2px] border-black rounded-[15px] lg:rounded-[20px] flex items-center justify-center hover:bg-green-100 hover:scale-110 transition-transform">
              <img src="/freedom_board/search_btn.png" alt="Search" className="w-4 h-4 lg:w-6 lg:h-6 object-contain drop-shadow-sm" />
            </button>
            <button className="w-10 h-8 lg:w-12 lg:h-10 bg-[#F3F3F3] border-[2px] border-black rounded-[15px] lg:rounded-[20px] flex items-center justify-center hover:bg-gray-200 hover:scale-110 transition-transform">
              <img src="/freedom_board/button2.png" alt="Button 2" className="w-4 h-4 lg:w-6 lg:h-6 object-contain drop-shadow-sm" />
            </button>
            <button className="w-10 h-8 lg:w-12 lg:h-10 bg-[#F3F3F3] border-[2px] border-black rounded-[15px] lg:rounded-[20px] flex items-center justify-center hover:bg-gray-200 hover:scale-110 transition-transform">
              <img src="/freedom_board/expand_btn.png" alt="Expand" className="w-4 h-4 lg:w-6 lg:h-6 object-contain drop-shadow-sm" />
            </button>
          </div>
        </div>

        <div
          className="w-full relative z-20 mt-2 border-[2px] border-black rounded-[5px] p-[20px] lg:p-[30px]"
          style={{
            backgroundColor: "#F6DCC6",
            boxShadow: "12px 20px 15.4px rgba(0, 0, 0, 0.25)"
          }}
        >
          <div className="relative w-full min-h-[600px] lg:min-h-[900px] z-10 rounded-[5px] border-2 border-black" style={{ backgroundColor: "#7D2727" }}>
            <div
              className="absolute inset-0 z-0 opacity-100 rounded-[3px] overflow-hidden"
              style={{ backgroundImage: "url('/freedom_board/board.png')", backgroundSize: "cover", backgroundPosition: "center" }}
            />

            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
              <img src="/freedom_board/logo.png" alt="GDGC Logo" className="w-[200px] lg:w-[350px]" />
            </div>

            {isLoading && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-[5px]">
                <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            {!isLoading && posts.filter(p => p.category === activeTab).map((post) => (
              <div
                key={post.id}
                className="absolute shadow-[6px_8px_10.7px_rgba(0,0,0,0.25)] cursor-pointer hover:scale-105 transition-transform w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] md:w-[250px] md:h-[250px]"
                style={{
                  top: `${post.y_pos}%`,
                  left: `${post.x_pos}%`,
                  transform: `rotate(${post.rotation}deg)`,
                  backgroundColor: post.color,
                }}
                onClick={() => setSelectedPost(post)}
              >
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-[#EA4335] rounded-full border-2 border-black shadow-[0px_4px_4px_rgba(0,0,0,0.25)] z-10">
                  <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-full opacity-60" />
                </div>

                {((interactions[post.id] || 0) + (post.likes || 0)) >= 10 && (
                  <div className="absolute -top-6 -right-6 z-20 text-[60px] drop-shadow-md rotate-[15deg]">🔥</div>
                )}

                <div className="w-full h-full p-2 sm:p-4 flex flex-col justify-center items-center mt-2">
                  <h3 className={`font-[family-name:var(--font-delicious-handrawn)] font-normal text-center leading-[1.1] uppercase px-1 sm:px-2 text-black ${post.title.length > 8 ? 'text-2xl sm:text-3xl md:text-4xl lg:text-[48px]' : 'text-3xl sm:text-4xl md:text-5xl lg:text-[60px]'}`}>
                    {post.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="absolute bottom-[-30px] right-[-30px] lg:bottom-[-40px] lg:right-[-40px] z-50 w-16 h-16 lg:w-24 lg:h-24 bg-[#E2E2E2] border-[3px] border-black rounded-full flex items-center justify-center hover:scale-110 transition-transform overflow-visible shadow-lg"
          >
            <img src="/freedom_board/add_btn.png" alt="Add Post Icon" className="w-[60%] h-[60%] object-contain drop-shadow-sm" />
          </button>
        </div>
      </div>

      <AddPostModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        activeTab={activeTab}
        onSubmit={handlePostSubmit}
      />

      <ViewPostModal
        post={selectedPost}
        onClose={() => {
          setSelectedPost(null);
          setShowReplies(false);
        }}
        likedPosts={likedPosts}
        onLikePost={handleLikePost}
        showReplies={showReplies}
        onToggleReplies={handleToggleReplies}
        isRepliesLoading={isRepliesLoading}
        replies={replies}
        likedReplies={likedReplies}
        onLikeReply={handleLikeReply}
        newReplyText={newReplyText}
        setNewReplyText={setNewReplyText}
        isReplying={isReplying}
        onReplySubmit={handleReplySubmit}
      />
    </div>
  );
}
