import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPosts } from "../services/api";
import Post from "./Post";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllPosts().then((data) => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  // Appelée par Post.jsx quand un post est supprimé
  function handleDelete(id) {
    setPosts(posts.filter((p) => p.id !== id));
  }

  if (loading) return <div className="loading">Chargement des posts...</div>;

  return (
    <div className="posts-container">
      <div className="posts-header">
        <h2>📋 Liste des Posts</h2>
        <button className="btn btn-add" onClick={() => navigate("/posts/add")}>
          ➕ Ajouter un Post
        </button>
      </div>
      <div className="posts-grid">
        {posts.map((post) => (
          <Post key={post.id} post={post} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

export default Posts;
