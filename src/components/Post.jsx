import { useNavigate } from "react-router-dom";
import { deletePost } from "../services/api";

function Post({ post, onDelete }) {
  const navigate = useNavigate();

  async function handleDelete() {
    const confirmed = window.confirm("Voulez-vous vraiment supprimer ce post ?");
    if (confirmed) {
      await deletePost(post.id);
      onDelete(post.id); // Met à jour la liste dans le composant parent
    }
  }

  return (
    <div className="post-card">
      <h3 className="post-title">{post.title}</h3>
      <div className="post-actions">
        <button
          className="btn btn-details"
          onClick={() => navigate(`/posts/${post.id}`)}
        >
          👁 Détails
        </button>
        <button
          className="btn btn-edit"
          onClick={() => navigate(`/posts/${post.id}/edit`)}
        >
          ✏️ Modifier
        </button>
        <button className="btn btn-delete" onClick={handleDelete}>
          🗑 Supprimer
        </button>
      </div>
    </div>
  );
}

export default Post;
