// Tes propres posts personnalisés
let posts = [
  {
    id: 1,
    title: "Les avantages de React par rapport à JavaScript pur",
    body: "React facilite le développement web grâce à ses composants réutilisables. Contrairement à JavaScript pur, React met à jour automatiquement l'interface quand les données changent.",
  },
  {
    id: 2,
    title: "Comment apprendre la programmation efficacement",
    body: "La meilleure façon d'apprendre à coder est de pratiquer chaque jour sur des projets concrets. Lire la théorie ne suffit pas, il faut coder, faire des erreurs et les corriger.",
  },
  {
    id: 3,
    title: "Le secteur tech en Tunisie est en pleine croissance",
    body: "De plus en plus de jeunes tunisiens se lancent dans le développement web et mobile. Les startups tech se multiplient à Tunis et les opportunités de travail à distance sont en forte augmentation.",
  },
  {
    id: 4,
    title: "Pourquoi j'ai choisi d'étudier le développement web",
    body: "J'ai choisi le développement web car c'est un domaine créatif et technique à la fois. Créer une application à partir de zéro et la voir fonctionner est une satisfaction incomparable.",
  },
];

let nextId = 5; // Pour générer les IDs des nouveaux posts

// Récupérer tous les posts
export async function getAllPosts() {
  return posts;
}

// Récupérer un post par ID
export async function getPostById(id) {
  const post = posts.find((p) => p.id === parseInt(id));
  return post || null;
}

// Ajouter un post
export async function addPost(post) {
  const newPost = { id: nextId++, ...post };
  posts.push(newPost);
  return newPost;
}

// Modifier un post
export async function updatePost(id, updatedPost) {
  posts = posts.map((p) =>
    p.id === parseInt(id) ? { ...p, ...updatedPost } : p
  );
  return updatedPost;
}

// Supprimer un post
export async function deletePost(id) {
  posts = posts.filter((p) => p.id !== parseInt(id));
  return true;
}