import React, { useState, useEffect } from "react";
import axios from "axios";

export default function EditPost({ post, onUpdate, onCancel }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // ✅ Fill selected post data into form
  useEffect(() => {
    if (post) {
      setTitle(post.title || "");
      setBody(post.body || "");
    }
  }, [post]);

  // ✅ Update post
  const updatePost = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:3001/updatepost/${post.id}`,
        {
          title,
          body,
        }
      );

      alert("Post updated successfully");

      // clear form
      setTitle("");
      setBody("");

      // refresh parent list
      onUpdate();

      // close edit form
      if (onCancel) onCancel();
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }
  };

  return (
    <form className="card p-4 shadow mt-4" onSubmit={updatePost}>
      <h3>Edit Post</h3>

      <input
        type="text"
        className="form-control my-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
        required
      />

      <textarea
        className="form-control my-2"
        rows="4"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Enter body"
        required
      />

      <div>
        <button type="submit" className="btn btn-warning me-2">
          Update Post
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}