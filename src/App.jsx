import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Posts from "./components/Posts";
import PostDetails from "./components/PostDetails";
import AddPost from "./components/AddPost";
import UpdatePost from "./components/UpdatePost";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      {/* Barre de navigation */}
      <nav className="navbar">
        <Link to="/" className="nav-brand">
          📰 Posts App
        </Link>
        <Link to="/posts/add" className="nav-link">
          ➕ Nouveau Post
        </Link>
      </nav>

      {/* Contenu principal */}
      <main className="main-content">
        <Routes>
          {/* Page d'accueil : liste des posts */}
          <Route path="/" element={<Posts />} />

          {/* Détails d'un post */}
          <Route path="/posts/:id" element={<PostDetails />} />

          {/* Ajouter un post */}
          <Route path="/posts/add" element={<AddPost />} />

          {/* Modifier un post */}
          <Route path="/posts/:id/edit" element={<UpdatePost />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
