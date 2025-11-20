import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PostCard({ post }) {
  const { users = [], currentUser, deletePost } = useAuth();
  const author = users.find((u) => u.id === post.authorId);
  const nav = useNavigate();
  const canEdit = currentUser && (currentUser.role === "admin" || currentUser.id === post.authorId);

  return (
    <article className="card glass flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">{post.title}</h3>
        <p className="text-sm text-muted line-clamp-3 mb-4">{post.content}</p>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm">{(author?.name || "U").charAt(0)}</div>
          <div className="text-xs text-muted">
            <div>{author?.name || "Unknown"}</div>
            <div>{new Date(post.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => nav(`/post/${post.id}`)} className="text-sm btn border">View</button>
          {canEdit && (
            <>
              <button onClick={() => nav(`/create?edit=${post.id}`)} className="text-sm btn">Edit</button>
              <button onClick={() => { if (confirm("Delete this post?")) deletePost(post.id); }} className="text-sm btn bg-red-500 text-white">Delete</button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
