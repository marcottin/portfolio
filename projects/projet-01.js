ajouterProjet({
  titre: "Accouplement magnétique",
  date: "2025-07",
  contexte: "Projet académique",
  vedette: false,
  image: "images/Accouplement/photo_assemblee.jpg",
  tags: ["Impression 3D", "Découpe laser", "Fusion 360", "QuickField", "C/C++ (Arduino)", "Python"],
  enseignements: {
    hard: ["Simulation magnétique", "Modélisation théorique", "Conception 3D", "Prototypage rapide", "Acquisition de données", "Filtrage numérique"],
    soft: ["Rigueur expérimentale", "Démarche scientifique", "Esprit critique", "Esprit de synthèse", "Autonomie"]  },
  description: [
    "Un accouplement magnétique transmet un couple d'un arbre à un autre sans aucun contact mécanique : des aimants, positionnés sur chaque arbre, interagissent pour transmettre l'effort. Ce projet couvre toute la démarche, du dimensionnement jusqu'à la validation expérimentale.",
    { image: "images/Accouplement/photo_desassemblee.jpg", legende: "Accouplement magnétique partiellement démonté."},
    "Je suis parti d'une étude bibliographique des configurations existantes, puis j'ai modélisé le système en 3D sous Fusion 360. J'ai ensuite étudié son comportement magnétique de deux façons complémentaires : par simulation sous QuickField et par une approche théorique.",
    "Le prototype a été fabriqué par impression 3D et découpe laser. Des capteurs reliés à une carte Arduino ont fourni des mesures que j'ai exploitées sous Python.",
    { image: "images/Accouplement/acquisition.jpg", legende: "Banc d'acquisition de données."},
    "Après avoir caractérisé les pièces mobiles (inertie, coefficients de frottement sec et visqueux) et les aimants (moment magnétique), j'ai pu comparer simulation, calcul et mesures : les trois sont en accord.",
    { image: "images/Accouplement/simulation.png", legende: "Simulation 2D de l'accouplement magnétique."},
    "Ce projet m'a permis de mener un cycle de conception complet, de l'étude préliminaire jusqu'à la validation expérimentale du prototype."
  ]
});