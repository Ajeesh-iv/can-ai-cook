import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { toast } from "sonner";

export interface Post {
  id: string;
  title: string;
  description: string;
  image_url: string;
  original_post_id: string | null;
  created_at: string;
  author: {
    id: string;
    username: string;
    avatar_url: string;
  };
  likes_count: number;
  comments_count: number;
  views_count: number;
  user_has_liked: boolean;
  comments?: {
    id: string;
    user_id: string;
    content: string;
    created_at: string;
    author: {
      id: string;
      username: string;
      avatar_url: string;
    };
  }[];
}

export function useSocial() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const getFeed = async (): Promise<Post[]> => {
    const { data, error } = await supabase
      .from("posts")
      .select(`
        *,
        author:profiles(id, username, avatar_url),
        likes(user_id),
        comments(
          id, content, created_at, user_id,
          author:profiles(id, username, avatar_url)
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Could not fetch feed:", error);
      toast.error(`Failed to load community feed: ${error.message || error.details || "Unknown error"}`);
      throw error;
    }

    return data.map((post: any) => ({
      ...post,
      author: post.author || { id: "unknown", username: "Unknown", avatar_url: "" },
      // likes_count and comments_count come directly from the post table thanks to our triggers!
      user_has_liked: user ? post.likes?.some((l: any) => l.user_id === user.$id) : false,
      views_count: post.views_count || 0,
      comments: post.comments?.sort((a: any, b: any) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    })) as Post[];
  };

  const { data: feed, isLoading: feedLoading } = useQuery({
    queryKey: ["community_feed"],
    queryFn: getFeed,
  });

  const createPost = useMutation({
    mutationFn: async (newPost: { title: string; description: string; image_url?: string; original_post_id?: string }) => {
      if (!user) throw new Error("Must be logged in");
      
      try {
        const { data, error } = await supabase
          .from("posts")
          .insert([{
            title: newPost.title,
            description: newPost.description,
            image_url: newPost.image_url || null,
            author_id: user.$id,
            original_post_id: newPost.original_post_id || null
          }])
          .select()
          .single();

        if (error) throw error;
        return data;
      } catch (err) {
        console.error("Failed to create post", err);
        throw err;
      }
    },
    onSuccess: () => {
      toast.success("Recipe posted successfully!");
      queryClient.invalidateQueries({ queryKey: ["community_feed"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Failed to post recipe.");
    }
  });

  const toggleLike = useMutation({
    mutationFn: async (postId: string) => {
      if (!user) throw new Error("Must be logged in");
      
      try {
        const { data: existingList, error: fetchErr } = await supabase
          .from("likes")
          .select("id")
          .eq("post_id", postId)
          .eq("user_id", user.$id);
          
        if (fetchErr) throw fetchErr;
          
        if (existingList && existingList.length > 0) {
          const idsToDelete = existingList.map((row) => row.id);
          const { error } = await supabase.from("likes").delete().in("id", idsToDelete);
          if (error) throw error;
        } else {
          const { error } = await supabase.from("likes").insert([{ post_id: postId, user_id: user.$id }]);
          if (error) throw error;
        }
      } catch (err) {
        console.error("Failed to toggle like", err);
        toast.error("Failed to like post");
        throw err;
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["community_feed"] })
  });

  const toggleFollow = useMutation({
    mutationFn: async (targetUserId: string) => {
      if (!user) throw new Error("Must be logged in");
      
      try {
        const { data: existingList, error: fetchErr } = await supabase
          .from("follows")
          .select("follower_id, following_id")
          .eq("follower_id", user.$id)
          .eq("following_id", targetUserId);
          
        if (fetchErr) throw fetchErr;
          
        if (existingList && existingList.length > 0) {
          const { error } = await supabase.from("follows")
            .delete()
            .eq("follower_id", user.$id)
            .eq("following_id", targetUserId);
          if (error) throw error;
        } else {
          const { error } = await supabase.from("follows").insert([{ follower_id: user.$id, following_id: targetUserId }]);
          if (error) throw error;
        }
      } catch (err) {
        console.error("Failed to toggle follow", err);
        toast.error("Failed to follow/unfollow");
        throw err;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_profile"] });
      queryClient.invalidateQueries({ queryKey: ["is_following"] });
    }
  });

  const addComment = useMutation({
    mutationFn: async ({ postId, content }: { postId: string, content: string }) => {
      if (!user) throw new Error("Must be logged in");
      
      try {
        const { error } = await supabase.from("comments").insert([{ 
          post_id: postId, 
          user_id: user.$id,
          content 
        }]);
        if (error) throw error;
      } catch (err) {
        console.error("Failed to add comment", err);
        toast.error("Failed to post comment");
        throw err;
      }
    },
    onSuccess: () => {
      toast.success("Comment added!");
      queryClient.invalidateQueries({ queryKey: ["community_feed"] });
    }
  });

  const updateProfile = useMutation({
    mutationFn: async ({ username, bio, avatar_url }: { username?: string, bio?: string, avatar_url?: string }) => {
      if (!user) throw new Error("Must be logged in");
      
      const updates: any = {};
      if (username !== undefined) updates.username = username;
      if (bio !== undefined) updates.full_name = bio; // Map bio to full_name
      if (avatar_url !== undefined) updates.avatar_url = avatar_url;

      try {
        const { error } = await supabase
          .from("profiles")
          .update(updates)
          .eq("id", user.$id);
          
        if (error) {
          console.warn("Supabase profile update failed, falling back to local/Appwrite prefs", error);
        }
      } catch (err) {
        console.warn("Supabase unreachable, falling back to local/Appwrite prefs", err);
      }
      
      // Always Update appwrite prefs if bio or avatar is updated
      const { account } = await import("@/integrations/appwrite/client");
      const currentPrefs = await account.getPrefs();
      const newPrefs = { ...currentPrefs };
      if (bio !== undefined) newPrefs.bio = bio;
      if (avatar_url !== undefined) newPrefs.avatar_url = avatar_url;
      await account.updatePrefs(newPrefs);

      if (username !== undefined) {
        await account.updateName(username);
      }
    },
    onSuccess: () => {
      toast.success("Profile updated!");
      queryClient.invalidateQueries({ queryKey: ["user_profile"] });
      queryClient.invalidateQueries({ queryKey: ["community_feed"] });
    },
    onError: (e) => {
      toast.error("Failed to update profile.");
      console.error(e);
    }
  });

  const deletePost = useMutation({
    mutationFn: async (postId: string) => {
      if (!user) throw new Error("Must be logged in");

      try {
        const { error } = await supabase.from("posts").delete().eq("id", postId).eq("author_id", user.$id);
        if (error) throw error;
      } catch (err) {
        console.error("Failed to delete post", err);
        throw err;
      }
    },
    onSuccess: () => {
      toast.success("Post deleted successfully.");
      queryClient.invalidateQueries({ queryKey: ["community_feed"] });
    },
    onError: () => toast.error("Failed to delete post.")
  });

  const deleteComment = useMutation({
    mutationFn: async ({ postId, commentId }: { postId: string, commentId: string }) => {
      if (!user) throw new Error("Must be logged in");

      try {
        const { error } = await supabase.from("comments").delete().eq("id", commentId).eq("user_id", user.$id);
        if (error) throw error;
      } catch (err) {
        console.error("Failed to delete comment", err);
        toast.error("Failed to delete comment");
        throw err;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["community_feed"] });
    }
  });

  const incrementView = useMutation({
    mutationFn: async ({ postId, currentViews }: { postId: string, currentViews: number }) => {
      try {
        const { error } = await supabase
          .from("posts")
          .update({ views_count: currentViews + 1 })
          .eq("id", postId);
        if (error) throw error;
      } catch (err) {
        console.error("Failed to increment view", err);
      }
    }
  });

  return {
    feed,
    feedLoading,
    createPost,
    toggleLike,
    toggleFollow,
    addComment,
    deleteComment,
    updateProfile,
    deletePost,
    incrementView
  };
}
