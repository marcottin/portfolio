ajouterProjet({
  titre: "Jeu du Sudoku",
  date: "2025-12",
  contexte: "Projet personnel",
  vedette: false,
  image: "images/Sudoku/partie.png",
  tags: ["Python", "Tkinter"],
  enseignements: {
    hard: ["Interface graphique", "Algorithmique"],
    soft: ["Curiosité", "Autoformation", "Logique"]
  },
  description: [
    "Pour m'initier au développement d'interfaces graphiques en Python, j'ai conçu un jeu de Sudoku complet, capable de générer ses propres grilles et d'assister le joueur.",
    "L'interface permet de saisir les chiffres directement dans la grille, de demander un indice ou de vérifier ses réponses. Plusieurs niveaux de difficulté sont disponibles : ils ajustent le nombre de cases préremplies au début de la partie.",
    { image: "images/Sudoku/choix-difficulte.png", legende: "Choix du niveau de difficulté."},
    "La génération repose sur la logique suivante : une grille complète est d'abord construite en tenant compte, pour chaque case vide, de la liste des chiffres autorisés (selon sa ligne, sa colonne et son bloc 3×3). À chaque étape, le programme remplit en priorité la case ayant le moins de candidats, limitant ainsi les impasses.",
    "Pour créer le puzzle final, des chiffres sont retirés progressivement. Après chaque suppression, un solveur basé sur la même logique vérifie l'unicité de la solution en interrompant sa recherche dès qu'il en détecte deux.",
    "Ce projet m'a permis de coder un algorithme de résolution tout en structurant mon application autour d'une interface graphique avec Tkinter."
  ]
});