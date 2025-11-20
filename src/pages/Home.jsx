import React from "react";
import { useAuth } from "../context/AuthContext";
import PostCard from "../components/PostCard";

export default function Home() {
  const { posts = [] } = useAuth();

  return (
    <main className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="h1 text-gray-900 dark:text-gray-100">Discover Posts</h1>
          <p className="text-muted mt-1">A modern minimal interface with glassmorphism cards & dashboard vibe.</p>
        </div>

        <div className="hidden md:block text-sm text-muted">Showing {posts.length} posts</div>
      </div>

      {posts.length === 0 ? (
        <div className="glass card">
          <h3 className="font-semibold">No posts yet</h3>
          <p className="text-muted">Create the first post to see it here.</p>
        </div>
      ) : (
        <section className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <PostCard key={p.id} post={p} />)}
        </section>
      )}
    </main>
  );
}
