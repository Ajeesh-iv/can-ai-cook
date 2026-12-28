import { X, Heart, MessageCircle, Send, Loader2, Share2, MoreHorizontal, Trash2, Camera } from "lucide-react";
import { type Post } from "@/hooks/useSocial";
import { useAuth } from "@/hooks/useAuth";
import { useSocial } from "@/hooks/useSocial";
import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { compressImage } from "@/utils/imageUpload";

interface PostDetailModalProps {
  post: Post;
  onClose: () => void;
}

export function PostDetailModal({ post, onClose }: PostDetailModalProps) {
  const { user } = useAuth();
  const { toggleLike, addComment, deleteComment, deletePost } = useSocial();
  const [commentText, setCommentText] = useState("");
  const [commentImage, setCommentImage] = useState("");
  const commentInputRef = useRef<HTMLInputElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const submitComment = () => {
    if (!commentText.trim() && !commentImage) return;
    
    let finalContent = commentText;
    if (commentImage) {
      finalContent += `\n![image](${commentImage})`;
    }
    
    addComment.mutate(
      { postId: post.id, content: finalContent },
      { onSuccess: () => { setCommentText(""); setCommentImage(""); } }
    );
  };

  const handleDeletePost = () => {
    if (confirm("Are you sure you want to delete this post?")) {
      deletePost.mutate(post.id, {
        onSuccess: () => {
          setIsMenuOpen(false);
          onClose();
        }
      });
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${post.id}`);
    toast.success("Link copied to clipboard!");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-10">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white hover:text-indigo-400 transition-colors z-[110]"
      >
        <X className="w-8 h-8" />
      </button>

      <div className="w-full max-w-5xl max-h-[90vh] bg-brand-surface flex flex-col md:flex-row overflow-hidden relative shadow-brutal border-4 border-brand-black animate-in zoom-in-95 duration-200">
        
        {/* Left Side: Image */}
        <div className="w-full md:w-[60%] bg-brand-card flex items-center justify-center min-h-[40vh] md:min-h-0 border-r-4 border-brand-black relative">
          {post.image_url ? (
            <img 
              src={post.image_url} 
              alt={post.title} 
              className="w-full h-full object-cover md:object-contain"
            />
          ) : (
            <div className="text-white opacity-50 flex flex-col items-center">
              <span className="font-bold text-xl">{post.title}</span>
              <span className="text-sm">No image provided</span>
            </div>
          )}
        </div>

        {/* Right Side: Details & Comments */}
        <div className="w-full md:w-[40%] flex flex-col h-full max-h-[50vh] md:max-h-none bg-brand-surface relative">
          
          {/* Header */}
          <div className="p-4 border-b-4 border-brand-black flex items-center justify-between bg-brand-card">
            <Link to={`/profile/${post.author.id}`} onClick={onClose} className="flex items-center gap-3 group">
              <img 
                src={post.author.avatar_url} 
                alt={post.author.username} 
                className="w-8 h-8 object-cover border-2 border-brand-black shadow-brutal-sm" 
              />
              <span className="font-mono font-bold text-sm text-brand-text group-hover:text-brand-cyan transition-colors uppercase">{post.author.username}</span>
            </Link>
            
            <div className="relative">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-1 text-zinc-400 hover:text-white transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-brand-card border-2 border-brand-black shadow-brutal overflow-hidden z-20">
                  {user?.$id === post.author.id && (
                    <button 
                      onClick={handleDeletePost}
                      className="w-full text-left px-4 py-3 font-mono text-sm font-bold text-white bg-red-500 hover:bg-red-600 flex items-center gap-2 border-b-2 border-brand-black"
                    >
                      <Trash2 className="w-4 h-4" /> DELETE_POST
                    </button>
                  )}
                  <button 
                    onClick={() => {
                      setIsMenuOpen(false);
                      onClose();
                    }}
                    className="w-full text-left px-4 py-3 font-mono text-sm font-bold text-brand-text hover:bg-brand-surface hover:text-brand-cyan flex items-center gap-2 border-b-2 border-brand-black"
                  >
                    GO TO PROFILE
                  </button>
                  <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-left px-4 py-3 font-mono text-sm font-bold text-brand-text hover:bg-brand-surface hover:text-brand-cyan"
                  >
                    CANCEL
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Comments Section (Scrollable) */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
            {/* Caption */}
            <div className="flex gap-3 bg-brand-card border-2 border-brand-black p-3 shadow-brutal-sm">
              <Link to={`/profile/${post.author.id}`} onClick={onClose}>
                <img src={post.author.avatar_url} alt={post.author.username} className="w-8 h-8 object-cover border border-brand-black" />
              </Link>
              <div className="flex-1 font-mono text-sm text-brand-text">
                <Link to={`/profile/${post.author.id}`} onClick={onClose} className="font-bold mr-2 text-brand-cyan hover:underline transition-colors uppercase">
                  {post.author.username}
                </Link>
                <span>{post.description || post.title}</span>
                <div className="text-[10px] text-brand-muted mt-2 uppercase tracking-wider">
                  {new Date(post.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Comments List */}
            {post.comments && post.comments.length > 0 ? (
              post.comments.map(comment => (
                <div key={comment.id} className="flex gap-3 group mt-4 bg-brand-surface border border-brand-border p-2">
                  <Link to={`/profile/${comment.author.id}`} onClick={onClose}>
                    <img src={comment.author.avatar_url} className="w-8 h-8 object-cover border border-brand-black" alt="avatar" />
                  </Link>
                  <div className="flex-1 font-mono text-sm break-words text-brand-text">
                    <Link to={`/profile/${comment.author.id}`} onClick={onClose} className="font-bold mr-2 text-brand-cyan hover:underline transition-colors uppercase">
                      {comment.author.username}
                    </Link>
                    {(() => {
                      const match = comment.content.match(/!\[image\]\((data:image\/[^;]+;base64,[^\)]+)\)/);
                      if (match) {
                        const text = comment.content.replace(match[0], '').trim();
                        return (
                          <div className="flex flex-col gap-2 mt-1">
                            {text && <span>{text}</span>}
                            <img src={match[1]} className="max-w-[150px] border border-brand-black" alt="attachment" />
                          </div>
                        );
                      }
                      return <span>{comment.content}</span>;
                    })()}
                    <div className="flex gap-3 text-xs text-brand-muted mt-2 font-bold items-center uppercase">
                      <span>{new Date(comment.created_at).toLocaleDateString()}</span>
                      <button className="hover:text-brand-text transition-colors" onClick={() => {
                        setCommentText(`@${comment.author.username} `);
                        commentInputRef.current?.focus();
                      }}>REPLY</button>
                      {user?.$id === comment.user_id && (
                        <button 
                          className="text-red-500 hover:text-red-400 hidden group-hover:block transition-colors"
                          onClick={() => deleteComment.mutate({ postId: post.id, commentId: comment.id })}
                        >
                          {deleteComment.isPending ? "..." : "DELETE"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-brand-muted mt-8 font-mono">
                <span className="text-sm font-bold uppercase">NO LOGS FOUND.</span>
                <span className="text-xs uppercase">INITIATE CONVERSATION.</span>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="p-4 border-t-4 border-brand-black mt-auto bg-brand-card">
            <div className="flex gap-4 mb-3 text-brand-text">
              <button onClick={() => toggleLike.mutate(post.id)} className="hover:text-red-500 transition-colors">
                <Heart className={`w-6 h-6 ${post.user_has_liked ? "fill-red-500 text-red-500" : ""}`} />
              </button>
              <button onClick={() => commentInputRef.current?.focus()} className="hover:text-brand-cyan transition-colors">
                <MessageCircle className="w-6 h-6" />
              </button>
              <button onClick={handleShare} className="hover:text-brand-lightgreen transition-colors">
                <Share2 className="w-6 h-6" />
              </button>
            </div>
            <div className="font-mono font-bold text-sm mb-1 text-brand-text">{post.likes_count} ENDORSEMENTS</div>
            <div className="font-mono text-[10px] text-brand-muted uppercase tracking-wider mb-3">
              {new Date(post.created_at).toLocaleDateString()}
            </div>
            
            <div className="flex items-center gap-2 border-t-2 border-brand-black pt-3 relative">
              {commentImage && (
                <div className="absolute -top-16 left-0 bg-brand-surface border-2 border-brand-black p-1 shadow-brutal flex items-start gap-2">
                  <img src={commentImage} alt="Preview" className="h-12 w-12 object-cover border border-brand-black" />
                  <button onClick={() => setCommentImage("")} className="text-red-500 hover:text-white transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <button 
                onClick={() => document.getElementById('comment-image-upload')?.click()}
                className="p-2 bg-brand-surface border-2 border-brand-border text-brand-text hover:text-brand-cyan hover:border-brand-cyan transition-colors"
              >
                <Camera className="w-5 h-5" />
              </button>
              <input 
                type="file" 
                id="comment-image-upload"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  if (e.target.files && e.target.files[0]) {
                    try {
                      const base64 = await compressImage(e.target.files[0], 600, 600);
                      setCommentImage(base64);
                    } catch (err) {
                      console.error("Failed to compress image", err);
                    }
                  }
                }}
              />
              <input 
                ref={commentInputRef}
                type="text"
                placeholder="INPUT LOG DATA..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitComment()}
                className="flex-grow bg-brand-surface border-2 border-brand-border p-2 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan"
              />
              <button 
                onClick={submitComment}
                disabled={addComment.isPending || (!commentText.trim() && !commentImage)}
                className="bg-brand-cyan text-black border-2 border-black p-2 font-mono text-sm font-bold shadow-brutal-sm neo-press disabled:opacity-50 uppercase"
              >
                {addComment.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "POST_COMMENT"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
