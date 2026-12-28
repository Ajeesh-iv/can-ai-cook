import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, Share2, Sparkles, Filter, Plus, ChefHat, Loader2, Send, MoreHorizontal, Trash2, Eye, Search } from "lucide-react";
import { useSocial, type Post } from "@/hooks/useSocial";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import CreateRecipeModal from "./CreateRecipeModal";
import { PostDetailModal } from "./PostDetailModal";
import { toast } from "sonner";

export default function CommunityFeed() {
  const { user } = useAuth();
  const { feed, feedLoading, toggleLike, addComment, deleteComment, deletePost, incrementView } = useSocial();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [remixPost, setRemixPost] = useState<{ id: string; title: string } | null>(null);
  const [commentingOn, setCommentingOn] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    const { data, error } = await supabase
      .from("profiles")
      .select("id, username, avatar_url")
      .ilike("username", `%${query}%`)
      .limit(5);
    
    if (!error && data) {
      setSearchResults(data);
    }
    setIsSearching(false);
  };

  const handleRemix = (post: Post) => {
    setRemixPost({ id: post.id, title: post.title });
    setIsModalOpen(true);
  };

  const handleNewPost = () => {
    setRemixPost(null);
    setIsModalOpen(true);
  };

  const handleOpenPost = (post: Post) => {
    setSelectedPost(post);
    incrementView.mutate({ postId: post.id, currentViews: post.views_count || 0 });
  };

  const submitComment = (postId: string) => {
    if (!commentText.trim()) return;
    addComment.mutate({ postId, content: commentText.trim() }, {
      onSuccess: () => {
        setCommentText("");
        setCommentingOn(null);
      }
    });
  };

  const handleShare = (postId: string) => {
    const url = `${window.location.origin}/post/${postId}`;
    navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard!");
  };

  return (
    <>
      <aside className="w-full flex-shrink-0 flex flex-col gap-6 min-h-full">
        {/* Header */}
        <div className="bg-brand-card border-2 border-brand-border shadow-brutal p-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-mono font-black uppercase text-white">COMMUNITY FEED</h2>
            <p className="font-mono text-[11px] text-brand-muted">AI recipes shared by the community</p>
          </div>
          <button 
            onClick={handleNewPost}
            className="bg-brand-lightgreen text-black border-2 border-black px-3 py-1.5 font-mono font-black text-xs uppercase shadow-brutal-sm neo-press flex items-center gap-1"
          >
            + NEW POST
          </button>
        </div>

        {/* User Search Bar */}
        <div className="relative">
          <div className="border-2 border-brand-border bg-brand-card p-3 shadow-brutal flex items-center gap-2">
            <span className="font-mono text-brand-lightgreen font-bold">›_</span>
            <input 
              type="text" 
              placeholder="SEARCH POSTS & CHEFS..." 
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full font-mono text-xs bg-transparent text-brand-text placeholder:text-brand-muted focus:outline-none"
            />
            {isSearching && <Loader2 className="w-4 h-4 text-brand-lightgreen animate-spin" />}
          </div>
          
          {/* Search Results Dropdown */}
          {searchQuery.trim() && searchResults.length > 0 && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-brand-card border-2 border-brand-border shadow-brutal z-50 overflow-hidden">
              {searchResults.map(result => (
                <Link 
                  key={result.id} 
                  to={`/profile/${result.id}`} 
                  className="flex items-center gap-3 p-3 hover:bg-brand-surface transition-colors border-b border-brand-border last:border-0"
                >
                  <img src={result.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${result.username}`} alt={result.username} className="w-8 h-8 object-cover border border-brand-border" />
                  <span className="text-xs font-mono font-bold text-white">{result.username}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6 flex-grow pb-12">
          {feedLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 text-brand-lightgreen animate-spin" /></div>
          ) : feed?.length === 0 ? (
            <p className="text-brand-muted font-mono text-sm text-center py-8 bg-brand-card border-2 border-brand-border shadow-brutal p-4">No data fragments found. Transmit the first recipe!</p>
          ) : (
            feed?.map((post) => (
              <article key={post.id} className="bg-brand-card border-2 border-brand-border shadow-brutal overflow-hidden flex flex-col relative">
                {post.image_url && (
                  <div className="relative border-b-2 border-brand-border cursor-pointer" onClick={() => handleOpenPost(post)}>
                    <img 
                      src={post.image_url} 
                      alt={post.title} 
                      className="w-full h-44 object-cover filter contrast-125 brightness-95" 
                    />
                    <div className="absolute top-2 right-2 bg-brand-black/90 text-brand-cyan font-mono text-[10px] px-2 py-0.5 uppercase font-bold border border-brand-cyan">
                      LOG #{post.id.substring(0,4)}
                    </div>
                  </div>
                )}

                <div className="p-4 flex flex-col gap-3 text-left">
                  <div className="flex items-center justify-between">
                    <Link to={`/profile/${post.author.id}`} className="flex items-center gap-2 group">
                      <div className="w-7 h-7 rounded-none bg-brand-surface border border-brand-lightgreen text-brand-lightgreen flex items-center justify-center font-mono font-bold text-xs overflow-hidden">
                        {post.author.avatar_url ? (
                          <img src={post.author.avatar_url} alt="avatar" className="w-full h-full object-cover" />
                        ) : (
                          post.author.username.substring(0,2).toUpperCase()
                        )}
                      </div>
                      <span className="font-mono text-xs font-bold text-brand-text group-hover:text-brand-lightgreen transition-colors">{post.author.username}</span>
                    </Link>

                    <div className="relative ml-auto">
                      <button 
                        onClick={() => setActiveMenuId(activeMenuId === post.id ? null : post.id)}
                        className="p-1 text-brand-muted hover:text-brand-lightgreen border border-transparent hover:border-brand-border transition-colors bg-brand-surface"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                      {activeMenuId === post.id && (
                        <div className="absolute right-0 top-full mt-1 w-32 bg-brand-card border-2 border-brand-border shadow-brutal-sm overflow-hidden z-20">
                          {user?.$id === post.author.id ? (
                            <button 
                              onClick={() => {
                                deletePost.mutate(post.id);
                                setActiveMenuId(null);
                              }}
                              className="w-full px-3 py-2 text-left font-mono text-xs text-red-400 hover:bg-brand-surface flex items-center gap-2 font-bold"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> DELETE
                            </button>
                          ) : (
                            <button className="w-full px-3 py-2 text-left font-mono text-xs text-brand-text hover:bg-brand-surface flex items-center gap-2 font-bold">
                              REPORT LOG
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-mono font-bold text-white leading-tight cursor-pointer hover:text-brand-lightgreen transition-colors" onClick={() => handleOpenPost(post)}>
                    {post.title}
                  </h3>
                  
                  {post.original_post_id && (
                    <div className="text-[10px] font-mono text-black bg-brand-lightgreen w-fit px-2 py-0.5 border border-black shadow-brutal-sm flex items-center gap-1 font-bold uppercase">
                      <Sparkles className="w-3 h-3" /> REMIXED
                    </div>
                  )}
                  
                  <p 
                    className="font-mono text-xs text-brand-muted line-clamp-2 cursor-pointer hover:text-brand-text transition-colors"
                    onClick={() => handleOpenPost(post)}
                  >
                    {post.description}
                  </p>
                
                <div className="flex items-center justify-between pt-3 border-t border-brand-border mt-2">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => toggleLike.mutate(post.id)}
                      className="border border-brand-border px-2 py-1 text-xs font-mono bg-brand-surface hover:border-brand-lightgreen text-brand-text flex items-center gap-1.5 font-bold transition-colors"
                    >
                      <Heart className={`w-3.5 h-3.5 ${post.user_has_liked ? 'fill-brand-radar text-brand-radar' : ''}`} /> {post.likes_count}
                    </button>
                    <button 
                      onClick={() => setCommentingOn(commentingOn === post.id ? null : post.id)}
                      className="border border-brand-border px-2 py-1 text-xs font-mono bg-brand-surface hover:border-brand-lightgreen text-brand-text flex items-center gap-1.5 font-bold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> {post.comments_count}
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleShare(post.id)}
                      className="border border-brand-border p-1 text-brand-muted hover:text-brand-cyan hover:border-brand-cyan transition-colors bg-brand-surface" 
                      title="Share"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleRemix(post)}
                      className="bg-brand-lightgreen text-black border-2 border-black px-3 py-1 text-xs font-mono font-black uppercase shadow-brutal-sm neo-press flex items-center gap-1"
                      title="Remix this recipe"
                    >
                      REMIX <Sparkles className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Comment Input section */}
                {commentingOn === post.id && (
                  <div className="mt-4 pt-3 border-t-2 border-brand-border flex flex-col gap-3">
                    <div className="space-y-3 mb-2 max-h-32 overflow-y-auto custom-scrollbar pr-2">
                      {post.comments && post.comments.length > 0 ? post.comments.map(comment => (
                        <div key={comment.id} className="flex gap-2 group">
                          <img src={comment.author.avatar_url} className="w-6 h-6 rounded-none border border-brand-border object-cover" alt="avatar" />
                          <div className="flex-1">
                            <div className="bg-brand-surface p-2 text-xs font-mono break-words text-brand-text border border-brand-border">
                              <span className="font-bold mr-1 text-white">{comment.author.username}:</span> 
                              {(() => {
                                const match = comment.content.match(/!\[image\]\((data:image\/[^;]+;base64,[^\)]+)\)/);
                                if (match) {
                                  const text = comment.content.replace(match[0], '').trim();
                                  return (
                                    <div className="flex flex-col gap-1 mt-1">
                                      {text && <span>{text}</span>}
                                      <img src={match[1]} className="max-w-[100px] border border-brand-black" alt="attachment" />
                                    </div>
                                  );
                                }
                                return <span>{comment.content}</span>;
                              })()}
                            </div>
                            <div className="flex gap-3 text-[10px] font-mono text-brand-muted mt-1 ml-1 font-bold">
                              <button className="hover:text-brand-lightgreen transition-colors" onClick={() => setCommentText(`@${comment.author.username} `)}>REPLY</button>
                              {user?.$id === comment.user_id && (
                                <button 
                                  className="hover:text-red-400 transition-colors hidden group-hover:block"
                                  onClick={() => deleteComment.mutate({ postId: post.id, commentId: comment.id })}
                                >
                                  {deleteComment.isPending ? "..." : "DEL"}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )) : (
                        <div className="text-xs font-mono text-brand-muted text-center py-2">NO LOGS FOUND. APPEND FIRST ENTRY.</div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <input 
                        type="text"
                        placeholder="APPEND LOG ENTRY..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="flex-grow bg-brand-surface border border-brand-border p-2 font-mono text-xs text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-lightgreen transition-colors"
                        onKeyDown={(e) => e.key === "Enter" && submitComment(post.id)}
                      />
                      <button 
                        onClick={() => submitComment(post.id)}
                        disabled={addComment.isPending || !commentText.trim()}
                        className="p-2 bg-brand-lightgreen text-black border border-black disabled:opacity-50 hover:bg-brand-lightgreenSoft shadow-brutal-sm neo-press font-mono font-bold text-xs uppercase transition-colors"
                      >
                        {addComment.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : "SEND_"}
                      </button>
                    </div>
                  </div>
                )}
                </div>
              </article>
            ))
          )}
        </div>
      </aside>

      <CreateRecipeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        originalPost={remixPost}
      />
      
      {selectedPost && (
        <PostDetailModal 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
        />
      )}
    </>
  );
}
