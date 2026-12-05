ajouterProjet({
  titre: "Traqueur de production solaire",
  date: "2026-08",
  contexte: "Projet personnel",
  vedette: true,
  image: "images/Traqueur/affichage_energie.gif",
  tags: ["ESP32", "C/C++", "API", "IoT", "Impression 3D"],
  enseignements: {
    hard: ["Systèmes embarqués", "Programmation", "Électronique", "Conception 3D", "Interface homme-machine"],
    soft: ["Esprit d'initiative", "Sens de l'ergonomie", "Souci du détail", "Sens de l'optimisation", "Souci de l'utilisateur"]
  },
  description: [
    "Ce boîtier permet de suivre la production d'énergie solaire de la maison et de savoir, d'un coup d'œil, quels appareils énergivores (voiture électrique, lave-linge, etc.) peuvent être utilisés avec le surplus d'électricité disponible.",
    { image: "images/Traqueur/affichage_energie.gif", legende: "Affichage de l'énergie disponible pour la voiture électrique."},
    "L'appareil propose deux modes. Le premier affiche l'énergie disponible, appareil par appareil. Le second gère les notifications par utilisateur : sur demande, il prévient la bonne personne quand brancher et débrancher un appareil, chaque utilisateur étant associé à une couleur.",
    { image: "images/Traqueur/activation_notification.gif", legende: "Mise en marche des notifications de \"l'utilisateur bleu\" pour la machine à laver."},
    "Le boîtier alerte aussi l'administrateur lorsque le disjoncteur des panneaux se déclenche, lorsque le programme rencontre des erreurs récurrentes, ou lorsqu'il serait plus rentable d'attendre les heures creuses plutôt que de consommer l'électricité du réseau.",
    { image: "images/Traqueur/notification.png", legende: "Exemple d'une notification reçue."},
    "Le programme dépasse 1500 lignes de C++. Il fait communiquer l'ESP32 avec plusieurs services : les serveurs d'Enphase Energy (pour l'authentification), la passerelle solaire locale de l'installation (pour les données de production), l'API des tarifs Tempo, l'API de messagerie WhatsApp et un serveur NTP (Network Time Protocol).",
    "Pour limiter sa consommation, l'ESP32 passe en veille profonde entre chaque requête et pendant la nuit. Il se réveille à intervalle régulier ou par appui sur un bouton. Sa consommation moyenne reste ainsi inférieure à 2 mW.",
    "L'ensemble de l'électronique est intégré dans un boîtier conçu en CAO puis fabriqué par impression 3D.",
    { image: "images/Traqueur/boitier.jpg", legende: "Photo du boîtier."},
    "De la communication avec des API à l'optimisation énergétique du microcontrôleur, ce projet m'a permis de concevoir un objet connecté complet, pensé pour un usage quotidien."
  ]
});