import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById } from "../services/api";

function PostDetails() {
  const { id } = useParams(); // Récupère l'id depuis l'URL
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getPostById(id).then((data) => {
      setPost(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="loading">Chargement...</div>;

  if (!post) return <div className="error">Post does not exist</div>;

  return (
    <div className="details-container">
      <button className="btn btn-back" onClick={() => navigate("/")}>
        ← Retour à la liste
      </button>
      <div className="details-card">
        <span className="post-id">Post #{post.id}</span>
        <h2 className="details-title">{post.title}</h2>
        <p className="details-body">{post.body}</p>
        <button
          className="btn btn-edit"
          onClick={() => navigate(`/posts/${post.id}/edit`)}
        >
          ✏️ Modifier ce post
        </button>
      </div>
    </div>
  );
}

export default PostDetails;
