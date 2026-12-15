/* ==========================================================================
   LUNÉVIA RP — CONFIGURATION DU SITE
   --------------------------------------------------------------------------
   Toutes les informations du serveur se modifient ICI, sans toucher à
   l'interface : nom, liens, images, couleurs, date de mise à jour,
   valeurs chiffrées du règlement et historique des versions.
   ========================================================================== */

window.LUNEVIA_CONFIG = {

  /* ---------- Informations du serveur ---------- */
  serveur: {
    nom: 'Lunévia RP',
    sousTitre: 'Règlement officiel',
    slogan: 'Sous la lune, chaque histoire compte.',
    description:
      'Lunévia RP est un serveur GTA V Roleplay francophone exigeant et immersif. ' +
      'Notre objectif : offrir des scènes cohérentes, du fair-play et une ville vivante ' +
      'où chaque joueur peut écrire une histoire qui lui ressemble, du civil honnête ' +
      'au chef d’organisation.',
    avertissement:
      'Chaque joueur doit avoir lu et compris l’intégralité de ce règlement avant de se connecter. ' +
      'Se connecter au serveur vaut acceptation du règlement. L’ignorance d’une règle ne peut ' +
      'jamais être invoquée pour contester une sanction.',
    miseAJour: '15 décembre 2026',
    version: '1.0.0'
  },

  /* ---------- Liens ---------- */
  liens: {
    discord: 'https://discord.gg/VOTRE-INVITATION',   // ← à remplacer
    connexion: '',                                     // ex : 'fivem://connect/cfx.re/join/xxxxxx' (laisser vide pour masquer)
    boutique: ''                                       // optionnel (laisser vide pour masquer)
  },

  /* ---------- Images (chemins relatifs) ---------- */
  images: {
    logo: 'img/logo.png',
    banniere: 'img/banner.png'
  },

  /* ---------- Couleurs (appliquées automatiquement au site) ---------- */
  couleurs: {
    principal: '#8b5cf6',
    clair: '#b49cff',
    fonce: '#35145f',
    noir: '#09090f'
  },

  /* ---------- Valeurs chiffrées du règlement ----------
     Ces valeurs sont insérées dans le texte du règlement via {{cle}}.
     aValider: true  → affichées avec un badge « à valider » sur le site.
     Passez aValider à false une fois la valeur confirmée par la direction. */
  valeurs: {
    age_minimum:              { valeur: '16 ans',                        aValider: true },
    personnages_max:          { valeur: '2 personnages',                 aValider: true },
    delai_reconnexion:        { valeur: '10 minutes',                    aValider: true },
    delai_ticket:             { valeur: '48 heures',                     aValider: true },
    preuve_duree:             { valeur: '1 minute',                      aValider: true },
    nlr_duree:                { valeur: '30 minutes',                    aValider: true },
    coma_duree:               { valeur: '10 minutes',                    aValider: true },
    protection_nouveaux:      { valeur: '10 heures de jeu',              aValider: true },
    delai_entre_braquages:    { valeur: '30 minutes',                    aValider: true },
    police_superette:         { valeur: '2 agents',                      aValider: true },
    police_fleeca:            { valeur: '4 agents',                      aValider: true },
    police_bijouterie:        { valeur: '4 agents',                      aValider: true },
    police_banque:            { valeur: '6 agents',                      aValider: true },
    braqueurs_superette:      { valeur: '3 participants',                aValider: true },
    braqueurs_fleeca:         { valeur: '4 participants',                aValider: true },
    braqueurs_bijouterie:     { valeur: '5 participants',                aValider: true },
    braqueurs_banque:         { valeur: '6 participants',                aValider: true },
    otages_max:               { valeur: '2 otages',                      aValider: true },
    gang_membres:             { valeur: '5 à 12 membres',                aValider: true },
    orga_membres:             { valeur: '4 à 10 membres',                aValider: true },
    mc_membres:               { valeur: '5 à 15 membres',                aValider: true },
    gangs_max_serveur:        { valeur: '6 gangs',                       aValider: true },
    alliances_max:            { valeur: '1 alliance déclarée',           aValider: true },
    conflit_duree_max:        { valeur: '7 jours',                       aValider: true },
    delai_entre_conflits:     { valeur: '48 heures',                     aValider: true },
    periode_probatoire:       { valeur: '14 jours',                      aValider: true },
    delai_recreation_orga:    { valeur: '30 jours',                      aValider: true },
    delai_nouveau_perso:      { valeur: '24 heures',                     aValider: true },
    heritage_max:             { valeur: '10 % des biens',                aValider: true },
    facture_justification:    { valeur: '25 000 $',                      aValider: true },
    jail_duree:               { valeur: '10 à 60 minutes',               aValider: true },
    exclusion_duree:          { valeur: 'jusqu’à 24 heures',             aValider: true },
    ban_temp_duree:           { valeur: '3 à 30 jours',                  aValider: true },
    delai_contestation:       { valeur: '7 jours',                       aValider: true },
    avertissements_max:       { valeur: '3 avertissements',              aValider: true }
  },

  /* ---------- Historique des mises à jour ---------- */
  historique: [
    {
      version: '1.0.0',
      date: '15 décembre 2026',
      changements: [
        'Publication du règlement officiel de Lunévia RP.',
        'Création des 16 catégories et du lexique RP.',
        'Mise en place du barème indicatif des sanctions.'
      ]
    }
  ]
};
