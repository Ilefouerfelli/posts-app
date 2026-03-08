import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addPost } from "../services/api";

function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); // Empêche le rechargement de la page
    setLoading(true);
    await addPost({ title, body, userId: 1 });
    setLoading(false);
    alert("Post ajouté avec succès !");
    navigate("/"); // Retour à la liste
  }

  return (
    <div className="form-container">
      <button className="btn btn-back" onClick={() => navigate("/")}>
        ← Retour
      </button>
      <div className="form-card">
        <h2>➕ Ajouter un Post</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Titre</label>
            <input
              id="title"
              type="text"
              placeholder="Entrez le titre du post..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="body">Contenu</label>
            <textarea
              id="body"
              placeholder="Entrez le contenu du post..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              required
            />
          </div>
          <button type="submit" className="btn btn-add" disabled={loading}>
            {loading ? "Ajout en cours..." : "✅ Ajouter"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPost;
