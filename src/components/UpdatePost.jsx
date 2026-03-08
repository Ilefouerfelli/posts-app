import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById, updatePost } from "../services/api";

function UpdatePost() {
  const { id } = useParams(); // Récupère l'id depuis l'URL
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Charger les données actuelles du post
  useEffect(() => {
    getPostById(id).then((data) => {
      if (data) {
        setTitle(data.title);
        setBody(data.body);
      }
      setLoading(false);
    });
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    await updatePost(id, { title, body, userId: 1 });
    setLoading(false);
    alert("Post modifié avec succès !");
    navigate("/"); // Retour à la liste
  }

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="form-container">
      <button className="btn btn-back" onClick={() => navigate("/")}>
        ← Retour
      </button>
      <div className="form-card">
        <h2>✏️ Modifier le Post #{id}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Titre</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="body">Contenu</label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              required
            />
          </div>
          <button type="submit" className="btn btn-edit" disabled={loading}>
            {loading ? "Modification..." : "💾 Enregistrer"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdatePost;
