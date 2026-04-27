"use client";

import { useEffect, useState } from "react";

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // GET POSTS
  const fetchPosts = () => {
    fetch("/api/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // ADD POST
  const addPost = async () => {
    await fetch("/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content }),
    });

    setTitle("");
    setContent("");
    fetchPosts();
  };

  // DELETE POST
  const deletePost = async (id: number) => {
    await fetch("/api/posts", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    fetchPosts();
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-amber-500 mb-4">
        Blog App
      </h1>

      {/* INPUT FORM */}
      <div className="mb-4">
        <input
          className="border p-2 m-1"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 m-1"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white px-4 py-2 m-1"
          onClick={addPost}
        >
          Add Post
        </button>
      </div>

      <hr />

      {/* POSTS LIST */}
      <div className="mt-4">
        {posts.map((post) => (
          <div key={post.id} className="border p-3 m-2 rounded">

            <h3 className="text-xl font-bold">
              {post.title}
            </h3>

            <p>{post.content}</p>

            <button
              className="bg-red-500 text-white px-3 py-1 mt-2 rounded-md hover:bg-red-700"
              onClick={() => deletePost(post.id)}
            >
              Delete
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}