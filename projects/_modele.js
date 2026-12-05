ajouterProjet({
  titre: "Titre du projet",
  date: "2026-01",
  contexte: "Stage, école, projet perso...",
  vedette: false,
  image: "images/mon-image.png",
  tags: ["Tag 1", "Tag 2", "Tag 3"],
  enseignements: {
    hard: ["Compétence technique 1", "Compétence technique 2"],
    soft: ["Qualité 1", "Qualité 2"]
  },
  description: [
    "Premier paragraphe : le problème et le contexte.",
    {
      image: "images/ma-figure.png",
      legende: "Légende en italique (facultative).",
      //taille: 60
    },
    "Deuxième paragraphe : ce que tu as fait, les outils, les choix.",
    "Troisième paragraphe : le résultat."
  ]
});
