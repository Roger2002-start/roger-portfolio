
import React, { useState } from "react";
import "./Blogger.css";

function Blogger() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "My Journey in Software Development",
      category: "Technology",
      date: "December 23, 2026",
      content:
        "Learning software development is an exciting journey. I enjoy building websites, solving problems and learning new technologies."
    },
    {
      id: 2,
      title: "Why I Love Web Development",
      category: "Web Development",
      date: "December 23, 2026",
      content:
        "Web development allows me to turn ideas into real applications using HTML, CSS, JavaScript and React."
    }
  ]);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");

  const addPost = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter a title and content.");
      return;
    }

    const newPost = {
      id: Date.now(),
      title,
      category: category || "General",
      date: new Date().toLocaleDateString(),
      content
    };

    setPosts([newPost, ...posts]);

    setTitle("");
    setCategory("");
    setContent("");
  };

  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <div className="blogger-container">

      <div className="blogger-header">
        <h1>My Blogger</h1>
        <p>Welcome to my personal blog</p>
      </div>

      <div className="blogger-content">

        <div className="blogger-card">
          <h2>Create New Blog Post</h2>

          <form onSubmit={addPost}>
            <input
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Enter category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <textarea
              placeholder="Write your blog content..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="5"
            />

            <button type="submit" className="blogger-button">
              Publish Post
            </button>
          </form>
        </div>

        <div className="blogger-posts">
          <h2>Latest Blog Posts</h2>

          {posts.length === 0 ? (
            <p>No blog posts available yet.</p>
          ) : (
            posts.map((post) => (
              <div className="blogger-card" key={post.id}>
                <h2>{post.title}</h2>

                <p className="blogger-meta">
                  {post.category} | {post.date}
                </p>

                <p>{post.content}</p>

                <button
                  className="blogger-button"
                  onClick={() => deletePost(post.id)}
                >
                  Delete Post
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Blogger;
