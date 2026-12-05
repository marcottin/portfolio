ajouterProjet({
  titre: "Jeu de Puissance 4",
  date: "2026-03",
  contexte: "Projet personnel",
  vedette: false,
  image: "images/Puissance_4/partie.gif",
  tags: ["Python", "Minimax", "Élagage alpha-bêta", "Heuristique", "Tkinter"],
  enseignements: {
    hard: ["Algorithmique", "Intelligence artificielle", "Interface graphique"],
    soft: ["Curiosité", "Esprit d'analyse", "Sens de l'optimisation"]
  },
  description: [
    "Pour comprendre concrètement comment une IA de jeu choisit son prochain coup, j'ai développé un Puissance 4 complet, jouable à la souris, face à un adversaire rapide et difficile à battre.",
    "L'IA repose sur un algorithme minimax. À chaque tour, elle anticipe les coups successifs des deux joueurs jusqu'à une profondeur limitée, évalue les positions obtenues grâce à une fonction heuristique, puis retient le meilleur coup.",
    "Un élagage alpha-bêta écarte les branches qui ne peuvent plus influencer la décision finale. L'IA explore ainsi plus profondément à temps égal, d'où sa rapidité.",
    "Plusieurs niveaux de difficulté sont disponibles : ils rendent l'IA plus ou moins performante en réduisant sa profondeur de calcul et en simplifiant sa fonction d'évaluation heuristique. Les modes les plus accessibles mettent en évidence les alignements dangereux, comme ci-dessous.",
    { image: "images/Puissance_4/3_alignes.png", legende: "Partie en cours : le joueur affronte l'IA en difficulté moyenne."},
    "Ce projet m'a permis d'implémenter un algorithme de décision classique de la théorie des jeux tout en optimisant ses performances pour conserver une interface fluide."
  ]
});