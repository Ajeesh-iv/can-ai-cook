import { useState, useRef } from "react";
import { useParams, Navigate, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useSocial, type Post } from "@/hooks/useSocial";
import { useTheme } from "next-themes";
import { Loader2, Settings, ChefHat, Heart, MessageCircle, LogOut, Moon, Sun, Lock, Globe, Camera } from "lucide-react";
import { PostDetailModal } from "@/components/PostDetailModal";
import { compressImage } from "@/utils/imageUpload";

const DEFAULT_AVATAR = "https://i.pinimg.com/originals/6c/eb/75/6ceb75052855a7c75e8134396f801f64.jpg";

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading, signOut } = useAuth();
  const { updateProfile, toggleFollow, incrementView } = useSocial();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editUsername, setEditUsername] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editAvatar, setEditAvatar] = useState("");
  const [isPrivate, setIsPrivate] = useState(false); // Mocked setting
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const targetUserId = id || user?.$id;

  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ["user_profile", targetUserId],
    enabled: !!targetUserId,
    queryFn: async () => {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", targetUserId)
          .single();
        if (error) throw error;
        return data;
    }
  });

  const { data: userPosts, isLoading: postsLoading } = useQuery({
    queryKey: ["user_posts", targetUserId],
    enabled: !!targetUserId,
    queryFn: async () => {
        const { data, error } = await supabase
          .from("posts")
          .select(`
            *,
            author:profiles!posts_author_id_fkey(id, username, avatar_url),
            likes(user_id),
            comments(
              id, content, created_at, user_id,
              author:profiles(id, username, avatar_url)
            )
          `)
          .eq("author_id", targetUserId)
          .order("created_at", { ascending: false });
        if (error) throw error;
        
        return data.map((post: any) => ({
          ...post,
          author: post.author ? { ...post.author, bio: post.author.full_name || post.author.bio } : profile,
          user_has_liked: user ? post.likes?.some((l: any) => l.user_id === user.$id) : false,
          likes_count: post.likes?.length || 0,
          comments_count: post.comments?.length || 0,
        })) as Post[];
    }
  });

  const { data: isFollowing } = useQuery({
    queryKey: ["is_following", user?.$id, targetUserId],
    enabled: !!user && !!targetUserId && user?.$id !== targetUserId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("follows")
        .select("follower_id")
        .eq("follower_id", user?.$id)
        .eq("following_id", targetUserId)
        .limit(1);
        
      if (error) throw error;
      return data && data.length > 0;
    }
  });

  if (authLoading || profileLoading) {
    return <div className="flex justify-center items-center h-full min-h-[50vh]"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>;
  }

  if (!targetUserId) return <Navigate to="/auth" />;
  if (!profile) return <div className="p-8 text-center text-muted-foreground">User not found.</div>;

  const isOwnProfile = user?.$id === targetUserId;

  const handleOpenSettings = () => {
    setEditUsername(profile.username);
    setEditBio(profile.full_name || profile.bio || "");
    setEditAvatar(profile.avatar_url || "");
    setIsSettingsOpen(true);
  };

  const handleSaveProfile = async () => {
    await updateProfile.mutateAsync({ username: editUsername, bio: editBio, avatar_url: editAvatar });
    setIsSettingsOpen(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/auth");
  };

  const handleOpenPost = (post: any) => {
    setSelectedPost(post);
    if (post.views_count !== undefined) {
      incrementView.mutate({ postId: post.id, currentViews: post.views_count });
      post.views_count += 1;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 pb-24 xl:pb-8 font-mono h-full overflow-y-auto">
      {/* Profile Header */}
      <div className="bg-brand-surface border-4 border-brand-black shadow-brutal p-6 md:p-10 mb-8 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left relative">
        {isOwnProfile && (
          <button 
            onClick={handleOpenSettings}
            className="absolute top-4 right-4 p-2 bg-brand-card text-brand-text border-2 border-brand-black hover:bg-brand-black hover:text-white transition-colors shadow-brutal-sm"
          >
            <Settings className="w-5 h-5" />
          </button>
        )}

        <img 
          src={profile.avatar_url || DEFAULT_AVATAR} 
          alt={profile.username} 
          className="w-32 h-32 border-4 border-brand-black object-cover bg-brand-card shadow-brutal"
        />

        <div className="flex-1 w-full">
          <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
            <h1 className="font-mono text-3xl font-black text-white tracking-tighter uppercase">{profile.username}</h1>
            {isOwnProfile ? (
              <button 
                onClick={handleOpenSettings}
                className="hidden md:block px-4 py-1.5 bg-brand-cyan text-black text-xs font-black uppercase border-2 border-black hover:bg-white transition-colors shadow-brutal-sm neo-press"
              >
                EDIT_PROFILE
              </button>
            ) : (
              <button 
                onClick={() => targetUserId && toggleFollow.mutate(targetUserId)}
                disabled={toggleFollow.isPending}
                className={`group px-6 py-1.5 text-xs font-black uppercase border-2 border-black transition-colors shadow-brutal-sm neo-press ${
                  isFollowing 
                    ? "bg-brand-surface text-brand-text hover:bg-red-500 hover:text-white" 
                    : "bg-brand-cyan text-black hover:bg-white"
                }`}
              >
                {toggleFollow.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                ) : isFollowing ? (
                  "UNFOLLOW"
                ) : (
                  "FOLLOW"
                )}
              </button>
            )}
          </div>
          <p className="text-brand-text font-black mb-1 uppercase text-xs tracking-tighter">CHEF {profile.username}</p>
          <p className="text-white mb-6 max-w-2xl text-xs uppercase font-bold whitespace-pre-wrap bg-brand-black inline-block px-2 py-1">{profile.full_name || profile.bio || "NO BIO YET."}</p>
          
          <div className="flex items-center justify-center md:justify-start gap-8 border-t-4 border-brand-black pt-4 md:border-none md:pt-0">
            <div className="text-center md:text-left">
              <span className="font-black text-white text-lg">{userPosts?.length || 0}</span>
              <span className="text-brand-text ml-1 text-xs uppercase font-bold">POSTS</span>
            </div>
            <div className="text-center md:text-left cursor-pointer hover:opacity-80">
              <span className="font-black text-white text-lg">{profile.followers_count || 0}</span>
              <span className="text-brand-text ml-1 text-xs uppercase font-bold">FOLLOWERS</span>
            </div>
            <div className="text-center md:text-left cursor-pointer hover:opacity-80">
              <span className="font-black text-white text-lg">{profile.following_count || 0}</span>
              <span className="text-brand-text ml-1 text-xs uppercase font-bold">FOLLOWING</span>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <h3 className="font-mono text-xl font-black text-white mb-6 border-t-4 border-brand-black pt-6 flex items-center justify-center gap-2 uppercase tracking-tighter">
        <ChefHat className="w-5 h-5 text-brand-cyan" /> DB_POSTS
      </h3>

      {postsLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 text-brand-cyan animate-spin" /></div>
      ) : userPosts?.length === 0 ? (
        <div className="text-center py-12 bg-brand-surface border-4 border-brand-black shadow-brutal">
          <div className="w-20 h-20 mx-auto border-4 border-brand-black flex items-center justify-center mb-4 bg-brand-card shadow-brutal">
            <Camera className="w-10 h-10 text-brand-muted" />
          </div>
          <h2 className="text-2xl font-black mb-2 text-white uppercase tracking-tighter">NO_POSTS_FOUND</h2>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-1 md:gap-6">
          {userPosts?.map((post) => (
            <div 
              key={post.id} 
              className="relative aspect-square bg-brand-surface border-4 border-brand-black shadow-brutal group cursor-pointer overflow-hidden"
              onClick={() => handleOpenPost(post)}
            >
              {post.image_url ? (
                <img src={post.image_url} alt={post.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-brand-card p-4 text-center">
                  <ChefHat className="w-8 h-8 text-brand-muted mb-2" />
                  <span className="text-xs font-black uppercase tracking-tighter truncate w-full text-white">{post.title}</span>
                </div>
              )}
              {/* Brutalist hover overlay */}
              <div className="absolute inset-0 bg-brand-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-black">
                <span className="flex items-center gap-2"><Heart className="w-6 h-6 fill-white" /> {post.likes_count}</span>
                <span className="flex items-center gap-2"><MessageCircle className="w-6 h-6 fill-white" /> {post.comments_count}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Post Detail Modal */}
      {selectedPost && (
        <PostDetailModal 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
        />
      )}

      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/80 backdrop-blur-sm p-4 font-mono">
          <div className="bg-brand-surface w-full max-w-md border-4 border-brand-black shadow-brutal flex flex-col overflow-hidden max-h-[90vh]">
            <header className="flex items-center justify-between p-5 border-b-4 border-brand-black bg-brand-card font-black text-lg text-white uppercase tracking-tighter">
              CONFIG_SETTINGS
              <button onClick={() => setIsSettingsOpen(false)} className="text-brand-text hover:text-white transition-colors bg-brand-black px-2 py-1 text-xs">DONE</button>
            </header>
            
            <div className="p-6 overflow-y-auto custom-scrollbar flex flex-col gap-6">
              {/* Edit Profile Section */}
              <section className="space-y-4">
                <h4 className="text-xs font-black text-black bg-brand-lightgreen px-2 py-1 uppercase tracking-tighter inline-block shadow-brutal-sm">EDIT_PROFILE</h4>
                <div className="flex items-center gap-4">
                  <div className="relative group cursor-pointer" onClick={() => document.getElementById('avatar-upload')?.click()}>
                    <img src={editAvatar || DEFAULT_AVATAR} alt="avatar" className="w-16 h-16 border-2 border-brand-black object-cover group-hover:opacity-50 transition-opacity" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-6 h-6 text-white drop-shadow-md" />
                    </div>
                  </div>
                  <input 
                    type="file" 
                    id="avatar-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      if (e.target.files && e.target.files[0]) {
                        try {
                          const base64 = await compressImage(e.target.files[0], 400, 400);
                          setEditAvatar(base64);
                        } catch (err) {
                          console.error("Failed to compress image", err);
                        }
                      }
                    }}
                  />
                  <input 
                    type="text" 
                    value={editAvatar} 
                    onChange={(e) => setEditAvatar(e.target.value)} 
                    className="flex-1 bg-brand-card border-2 border-brand-border px-3 py-2.5 text-xs font-bold text-brand-text focus:outline-none focus:border-brand-cyan placeholder:text-brand-muted transition-colors uppercase"
                    placeholder="IMG_URL OR UPLOAD..."
                  />
                </div>
                <div>
                  <label className="text-xs font-black text-brand-text uppercase tracking-tighter mb-1 block">USERNAME</label>
                  <input 
                    type="text" 
                    value={editUsername} 
                    onChange={(e) => setEditUsername(e.target.value)} 
                    className="w-full bg-brand-card border-2 border-brand-border px-3 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-brand-cyan transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-black text-brand-text uppercase tracking-tighter mb-1 block">BIO</label>
                  <textarea 
                    value={editBio} 
                    onChange={(e) => setEditBio(e.target.value)} 
                    className="w-full bg-brand-card border-2 border-brand-border px-3 py-2.5 text-xs font-bold text-white h-20 resize-none focus:outline-none focus:border-brand-cyan transition-colors uppercase"
                  />
                </div>
                <button 
                  onClick={handleSaveProfile} 
                  disabled={updateProfile.isPending} 
                  className="w-full py-3 bg-brand-cyan text-black border-2 border-black font-black uppercase flex justify-center items-center gap-2 hover:bg-white transition-colors shadow-brutal-sm neo-press text-xs"
                >
                  {updateProfile.isPending && <Loader2 className="w-4 h-4 animate-spin" />} STORE_CHANGES
                </button>
              </section>

              <hr className="border-t-4 border-brand-black" />

              {/* Account Settings */}
              <section className="space-y-2">
                <h4 className="text-xs font-black text-black bg-brand-lightgreen px-2 py-1 uppercase tracking-tighter inline-block shadow-brutal-sm mb-4">ACCOUNT</h4>
                
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3 text-white font-bold uppercase text-xs">
                    {isPrivate ? <Lock className="w-5 h-5 text-brand-cyan" /> : <Globe className="w-5 h-5 text-brand-cyan" />}
                    PRIVATE_ACCOUNT
                  </div>
                  <button 
                    onClick={() => setIsPrivate(!isPrivate)}
                    className={`w-12 h-6 border-2 border-brand-black transition-colors relative shadow-brutal-sm ${isPrivate ? 'bg-brand-cyan' : 'bg-brand-card'}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white border-2 border-black transition-all ${isPrivate ? 'left-6' : 'left-1'}`} />
                  </button>
                </div>
              </section>

              <section className="space-y-4">
                <h4 className="text-xs font-black text-black bg-brand-lightgreen px-2 py-1 uppercase tracking-tighter inline-block shadow-brutal-sm">ACCOUNT_SETTINGS</h4>
                
                <div className="flex items-center justify-between p-4 bg-brand-card border-2 border-brand-black shadow-brutal-sm">
                  <div className="flex items-center gap-3">
                    <Moon className="w-5 h-5 text-brand-text" />
                    <div>
                      <div className="text-xs font-black text-white uppercase">DARK_MODE</div>
                      <div className="text-xs text-brand-muted uppercase font-bold">TOGGLE_THEME</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={theme === 'dark'} onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
                    <div className="w-11 h-6 bg-brand-card border-2 border-black peer-focus:outline-none peer peer-checked:after:translate-x-full peer-checked:after:border-black after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-black after:border-2 after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-cyan"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-brand-card border-2 border-brand-black shadow-brutal-sm opacity-50 cursor-not-allowed">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-brand-text" />
                    <div>
                      <div className="text-xs font-black text-white uppercase">PRIVATE_ACCOUNT</div>
                      <div className="text-xs text-brand-muted uppercase font-bold">RESTRICT_ACCESS</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-not-allowed">
                    <input type="checkbox" className="sr-only peer" disabled />
                    <div className="w-11 h-6 bg-brand-card border-2 border-black peer-focus:outline-none peer after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-brand-muted after:border-black after:border-2 after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
              </section>

              {/* Advanced App Settings Center */}
              <section className="space-y-4 pt-2">
                <h4 className="text-xs font-black text-black bg-brand-lightgreen px-2 py-1 uppercase tracking-tighter inline-block shadow-brutal-sm">APP_SETTINGS</h4>
                
                <div className="flex items-center justify-between p-4 bg-brand-card border-2 border-brand-black shadow-brutal-sm">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-brand-text" />
                    <div>
                      <div className="text-xs font-black text-white uppercase">DATA_USAGE</div>
                      <div className="text-xs text-brand-muted uppercase font-bold">HQ_UPLOADS</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-brand-card border-2 border-black peer-focus:outline-none peer peer-checked:after:translate-x-full peer-checked:after:border-black after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-black after:border-2 after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-cyan"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-brand-card border-2 border-brand-black shadow-brutal-sm">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-brand-text" />
                    <div>
                      <div className="text-xs font-black text-white uppercase">PUSH_NOTIFICATIONS</div>
                      <div className="text-xs text-brand-muted uppercase font-bold">RECEIVE_ALERTS</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-brand-card border-2 border-black peer-focus:outline-none peer peer-checked:after:translate-x-full peer-checked:after:border-black after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-black after:border-2 after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-cyan"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-brand-card border-2 border-brand-black shadow-brutal-sm">
                  <div className="flex items-center gap-3">
                    <Moon className="w-5 h-5 text-brand-text" />
                    <div>
                      <div className="text-xs font-black text-white uppercase">QUIET_MODE</div>
                      <div className="text-xs text-brand-muted uppercase font-bold">MUTE_SLEEP_HOURS</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-brand-card border-2 border-black peer-focus:outline-none peer peer-checked:after:translate-x-full peer-checked:after:border-black after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-black after:border-2 after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-cyan"></div>
                  </label>
                </div>
              </section>

              <button 
                onClick={handleLogout}
                className="w-full py-3.5 flex items-center justify-center gap-2 text-black font-black uppercase hover:bg-white bg-red-500 border-2 border-black transition-colors shadow-brutal-sm neo-press text-xs"
              >
                <LogOut className="w-5 h-5" /> LOGOUT
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
