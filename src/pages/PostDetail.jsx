import React from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PostDetail() {
  const { id } = useParams();
  const { posts = [], users = [] } = useAuth();
  const post = posts.find((p) => p.id === id);
  if (!post) return <div className="container mx-auto p-6">Post not found.</div>;
  const author = users.find((u) => u.id === post.authorId);

  return (
    <div className="container mx-auto py-8">
      <div className="glass card max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100">{post.title}</h1>
        <div className="flex items-center gap-3 text-sm text-muted mb-4">
          <div className="w-9 h-9 rounded-full bg-indigo-500 text-white flex items-center justify-center">{(author?.name || "U").charAt(0)}</div>
          <div>
            <div>{author?.name || "Unknown"}</div>
            <div className="text-xs">{new Date(post.createdAt).toLocaleString()}</div>
          </div>
        </div>

        <div className="prose dark:prose-invert text-gray-700 dark:text-gray-200">{post.content}</div>
      </div>
    </div>
  );
}
