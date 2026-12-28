import { useState, useEffect } from "react";
import { useSocial } from "@/hooks/useSocial";
import { X, Loader2, Camera } from "lucide-react";
import { compressImage } from "@/utils/imageUpload";
import { useAuth } from "@/hooks/useAuth";

interface CreateRecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
  originalPost?: { id: string; title: string; description?: string } | null;
}

export default function CreateRecipeModal({ isOpen, onClose, originalPost }: CreateRecipeModalProps) {
  const { user } = useAuth();
  const { createPost } = useSocial();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (isOpen) {
      setTitle(originalPost?.title ? (originalPost.description ? originalPost.title : `Remix: ${originalPost.title}`) : "");
      setDescription(originalPost?.description || "");
    }
  }, [isOpen, originalPost]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    try {
      await createPost.mutateAsync({
        title,
        description,
        image_url: imageUrl,
        original_post_id: originalPost?.id
      });
      setTitle("");
      setDescription("");
      setImageUrl("");
      onClose();
    } catch (e) {
      // Error handled in hook
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <div className="bg-brand-surface w-full max-w-lg shadow-brutal flex flex-col overflow-hidden border-4 border-brand-black">
        <header className="flex items-center justify-between p-5 border-b-4 border-brand-black bg-brand-card">
          <h2 className="font-mono font-black text-lg text-white uppercase tracking-tighter">
            {originalPost ? "REMIX_RECIPE" : "NEW_POST"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-red-500 hover:text-white transition-colors text-brand-text border-2 border-transparent hover:border-black shadow-brutal-sm">
            <X className="w-5 h-5" />
          </button>
        </header>
        
        <div className="p-6">
          {!user ? (
            <div className="text-center py-8">
              <p className="font-mono text-sm text-brand-muted mb-4 uppercase">UNAUTHORIZED_ACCESS</p>
              <button onClick={onClose} className="w-full bg-brand-card border-2 border-brand-border p-3 font-mono font-bold text-brand-text hover:bg-brand-surface hover:text-brand-cyan shadow-brutal neo-press">ABORT</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {originalPost && (
                <div className="p-3 bg-brand-card border-2 border-brand-lightgreen font-mono text-xs text-brand-text shadow-brutal-sm">
                  REMIXING_FROM: <span className="font-bold text-brand-lightgreen uppercase">{originalPost.title}</span>
                </div>
              )}
              
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider block">POST_TITLE</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. GRANDMA'S APPLE PIE"
                  className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider block">IMAGE (URL OR UPLOAD)</label>
                <div className="flex items-center gap-2">
                  <button 
                    type="button"
                    onClick={() => document.getElementById('post-image-upload')?.click()}
                    className="p-3 bg-brand-surface border-2 border-brand-border text-brand-text hover:text-brand-cyan hover:border-brand-cyan transition-colors flex-shrink-0"
                  >
                    <Camera className="w-5 h-5" />
                  </button>
                  <input 
                    type="file" 
                    id="post-image-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      if (e.target.files && e.target.files[0]) {
                        try {
                          const base64 = await compressImage(e.target.files[0], 800, 800);
                          setImageUrl(base64);
                        } catch (err) {
                          console.error("Failed to compress image", err);
                        }
                      }
                    }}
                  />
                  <input 
                    type="url" 
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="HTTPS://EXAMPLE.COM/IMG.JPG OR UPLOAD"
                    className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider block">LOG_DATA (STORY & STEPS)</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="ENTER RECIPE DETAILS..."
                  className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan h-32 resize-none"
                  required
                />
              </div>

              {/* Advanced Settings */}
              <div className="pt-5 border-t-2 border-brand-border mt-2">
                <h4 className="font-mono text-xs font-bold text-brand-muted uppercase tracking-wider mb-4">ADVANCED_CONFIG</h4>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm font-bold text-brand-text">HIDE_ENDORSEMENTS</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-brand-card border-2 border-brand-border peer-focus:outline-none peer peer-checked:after:translate-x-full peer-checked:after:border-black after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-brand-muted after:border-transparent after:border-2 after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-cyan"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-brand-text">DISABLE_COMMENTS</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-brand-card border-2 border-brand-border peer-focus:outline-none peer peer-checked:after:translate-x-full peer-checked:after:border-black after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-brand-muted after:border-transparent after:border-2 after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-cyan"></div>
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={createPost.isPending}
                className="w-full bg-brand-cyan text-black border-2 border-black p-3 font-mono font-black uppercase shadow-brutal neo-press flex justify-center items-center gap-2 mt-6 disabled:opacity-50"
              >
                {createPost.isPending ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <span className="text-black animate-pulse">●</span>}
                {createPost.isPending ? "POSTING..." : "SUBMIT_POST"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
