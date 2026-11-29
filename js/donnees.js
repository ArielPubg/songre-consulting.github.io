/* =====================================================================
   CONTENU DES PAGES « RÉALISATIONS » ET « ACTUALITÉS »
   Pour publier : ajoutez un bloc { ... } dans la liste, enregistrez, c'est en ligne.
   Les images vont dans img/realisations/ ou img/actualites/ (JPG, PNG, WebP ou SVG, format 16:10 conseillé).
   ===================================================================== */

/* ---- RÉALISATIONS ----
   service : Site vitrine | Application mobile | Application desktop | Agent IA | Automatisation | Données
   video   : adresse de la vidéo de démonstration : fichier du dossier videos/ (ex. "videos/ma-demo.mp4")
             ou lien YouTube / Vimeo. Le bouton « Regarder la démo » l'ouvre dans une fenêtre.
   lien    : (facultatif) adresse du projet en ligne                                                  */
const REALISATIONS = [
  { titre: "Site vitrine pour un atelier de couture",
    service: "Site vitrine", image: "img/realisations/r1.svg", video: "videos/site-vitrine.mp4",
    description: "Présentation des créations, galerie photo et demande de rendez-vous en ligne, pour être trouvé facilement sur Google.",
    tags: ["Design sur mesure", "SEO", "Responsive"] },
  { titre: "Application de commande pour une boutique artisanale",
    service: "Application mobile", image: "img/realisations/r2.svg", video: "videos/app-commande.mp4",
    description: "Catalogue de produits, commandes en quelques clics et suivi des ventes, pensés pour le téléphone.",
    tags: ["Android / iOS", "Catalogue", "Commandes"] },
  { titre: "Assistant intelligent pour répondre aux clients",
    service: "Agent IA", image: "img/realisations/r3.svg", video: "videos/assistant-ia.mp4",
    description: "Un assistant qui répond aux questions fréquentes (livraison, paiement, horaires) à partir des documents de l’entreprise.",
    tags: ["RAG", "WhatsApp", "Disponible 24h/24"] },
  { titre: "Automatisation du suivi des commandes",
    service: "Automatisation", image: "img/realisations/r4.svg", video: "videos/automatisation.mp4",
    description: "Plus de copier-coller : la commande est enregistrée, le client est prévenu et le suivi se fait tout seul.",
    tags: ["Formulaire", "Tableur", "Notifications"] },
  { titre: "Tableau de bord des ventes",
    service: "Données", image: "img/realisations/r5.svg", video: "videos/tableau-de-bord.mp4",
    description: "Ventes, clients et croissance réunis sur un seul écran pour décider plus vite, sans manipuler de fichiers.",
    tags: ["Indicateurs", "Graphiques", "Rapports"] },
  { titre: "Logiciel de gestion de stock",
    service: "Application desktop", image: "img/realisations/r6.svg", video: "videos/gestion-stock.mp4",
    description: "Un logiciel fiable pour suivre les entrées, les sorties et les alertes de stock, même avec une connexion instable.",
    tags: ["Windows", "Hors ligne", "Stock"] }
];

/* ---- ACTUALITÉS ----
   date : AAAA-MM-JJ (les plus récentes s'affichent en premier)
   lien : (facultatif) adresse de l'article ou de la publication complète                           */
const ACTUALITES = [
  { titre: "Bienvenue sur le nouveau site de Songre Consulting",
    date: "2026-11-29", image: "img/actualites/a1.svg",
    description: "Découvrez nos services, notre approche et nos projets. Suivez-nous aussi sur LinkedIn, Facebook et TikTok pour ne rien manquer." },
  { titre: "Pourquoi une PME a besoin d’un site web professionnel",
    date: "2026-11-22", image: "img/actualites/a2.svg",
    description: "Être trouvé sur Google, rassurer ses clients, recevoir des demandes à toute heure : les raisons de se lancer, simplement." },
  { titre: "Automatiser les tâches répétitives : par où commencer ?",
    date: "2026-11-15", image: "img/actualites/a3.svg",
    description: "Saisies, relances, messages identiques : comment repérer ce qui prend du temps et le confier à un outil." }
];
