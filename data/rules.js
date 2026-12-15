/* ==========================================================================
   LUNÉVIA RP — CONTENU DU RÈGLEMENT
   --------------------------------------------------------------------------
   Comment modifier :
   - Chaque catégorie possède un id, un titre, une icône, une description
     et une liste de sections (sous-catégories).
   - Chaque section contient des articles :
       { texte: '...', important: true, exemple: '...' }
     « important » et « exemple » sont facultatifs.
   - La numérotation (Art. 3.2.1…) est automatique : ajoutez, retirez ou
     déplacez des articles librement.
   - {{cle}} insère une valeur définie dans data/config.js (rubrique valeurs).
   - Le lexique utilise des « termes » : { terme, definition, exemple }.
   - Une section peut contenir un « tableau » : { colonnes: [...], lignes: [[...]] }.
   - Icônes disponibles : voir README.md.
   ========================================================================== */

window.LUNEVIA_REGLEMENT = [

  /* ======================================================================
     1. RÈGLEMENT GÉNÉRAL
     ====================================================================== */
  {
    id: 'general',
    titre: 'Règlement général',
    icone: 'scale',
    description: 'Les règles de base qui s’appliquent à tous les joueurs, en toutes circonstances, en jeu comme sur nos plateformes.',
    sections: [
      {
        id: 'respect',
        titre: 'Respect entre joueurs',
        articles: [
          { texte: 'Le respect entre joueurs est la règle fondamentale de Lunévia RP. Derrière chaque personnage se trouve une personne réelle : les propos et comportements HRP (hors roleplay) doivent rester courtois en toutes circonstances.', important: true },
          { texte: 'Un personnage peut être désagréable, arrogant ou menaçant dans le cadre du RP. Cela ne doit jamais servir de prétexte pour viser le joueur derrière le personnage.', exemple: 'Votre personnage insulte un rival lors d’une altercation RP : c’est autorisé. Faire une remarque sur la voix, l’âge ou la vie réelle du joueur ne l’est pas.' },
          { texte: 'Les insultes HRP, les provocations répétées et le dénigrement d’un joueur ou d’une communauté sont interdits, en jeu, en vocal, sur Discord comme en message privé.' },
          { texte: 'Chaque joueur doit faire en sorte que la scène reste agréable pour tous les participants, y compris ceux dont le personnage « perd ».' }
        ]
      },
      {
        id: 'comportement',
        titre: 'Comportement en jeu',
        articles: [
          { texte: 'Le serveur est un serveur roleplay sérieux : chaque joueur incarne un personnage et doit rester en RP en permanence lorsqu’il est connecté, sauf situation exceptionnelle (bug, intervention staff).', important: true },
          { texte: 'Les comportements de type « deathmatch » (attaquer ou tuer sans raison RP valable) sont strictement interdits.' },
          { texte: 'Le personnage doit agir comme une personne réelle le ferait dans la même situation : il tient à sa vie, à ses biens et à sa liberté.' },
          { texte: 'Les zones de spawn, l’hôpital, le commissariat et les zones signalées comme « safe zone » sont des lieux où toute action agressive est interdite, sauf scène validée par le staff.', important: true },
          { texte: 'Le troll, l’anti-jeu et les actions destinées uniquement à gâcher l’expérience des autres sont sanctionnés.' }
        ]
      },
      {
        id: 'harcelement',
        titre: 'Harcèlement et discrimination',
        articles: [
          { texte: 'Toute forme de harcèlement HRP est interdite : messages répétés non désirés, acharnement sur un joueur, suivi abusif, menaces visant la personne réelle.', important: true },
          { texte: 'Les propos racistes, sexistes, homophobes, transphobes, antisémites, validistes ou discriminatoires de quelque nature que ce soit sont interdits, y compris « pour le RP ».', important: true },
          { texte: 'Le RP à caractère sexuel explicite, les scènes à connotation pédophile et l’apologie du terrorisme ou de crimes réels sont strictement interdits et entraînent un bannissement définitif.', important: true },
          { texte: 'L’acharnement RP sur un même joueur (le cibler à chaque connexion sans évolution de l’histoire) est assimilé à du harcèlement.', exemple: 'Braquer le même joueur trois soirs de suite sans lien RP entre les scènes est considéré comme de l’acharnement.' }
        ]
      },
      {
        id: 'triche',
        titre: 'Triche et logiciels externes',
        articles: [
          { texte: 'L’utilisation de tout logiciel de triche, menu modifié, injecteur, macro ou programme offrant un avantage est interdite et entraîne un bannissement définitif sans avertissement.', important: true },
          { texte: 'Les modifications graphiques qui procurent un avantage (suppression de la végétation, éclairage permettant de voir dans le noir, réticule modifié…) sont interdites.' },
          { texte: 'L’utilisation d’un logiciel de communication externe (Discord, appel téléphonique) pour transmettre des informations obtenues hors jeu pendant une scène est considérée comme du metagaming.' }
        ]
      },
      {
        id: 'bugs',
        titre: 'Exploitation de bugs',
        articles: [
          { texte: 'Exploiter volontairement un bug du jeu, d’un script ou de la carte pour en tirer un avantage est interdit.', important: true },
          { texte: 'Tout bug découvert doit être signalé au staff via un ticket Discord. Les joueurs qui signalent un bug de manière constructive peuvent être récompensés.' },
          { texte: 'Utiliser les limites du moteur du jeu (passer à travers un mur, se cacher dans une texture, sauter d’un toit sans dégâts) est interdit.', exemple: 'Se coincer volontairement dans un décor pour échapper à la police est une exploitation de bug.' }
        ]
      },
      {
        id: 'duplication',
        titre: 'Duplication d’objets',
        articles: [
          { texte: 'Toute duplication d’argent, d’objets, d’armes ou de véhicules est strictement interdite, qu’elle soit volontaire ou exploitée après une découverte accidentelle.', important: true },
          { texte: 'Les biens obtenus par duplication sont retirés, et les comptes concernés peuvent être remis à zéro.' },
          { texte: 'Un joueur qui constate une duplication accidentelle doit immédiatement prévenir le staff : signaler de bonne foi n’entraîne pas de sanction.' }
        ]
      },
      {
        id: 'deconnexion',
        titre: 'Déconnexion abusive',
        articles: [
          { texte: 'Se déconnecter pour éviter une scène, une arrestation, une mort ou une perte de biens est interdit (combat logging).', important: true },
          { texte: 'En cas de crash pendant une scène, le joueur doit se reconnecter dans un délai de {{delai_reconnexion}} et prévenir les participants, puis reprendre la scène là où elle s’était arrêtée.' },
          { texte: 'Si un départ est inévitable (urgence réelle), le joueur doit l’annoncer en HRP aux participants et ouvrir un ticket pour expliquer la situation.' }
        ]
      },
      {
        id: 'staff',
        titre: 'Respect du staff',
        articles: [
          { texte: 'Les membres du staff sont des bénévoles. Leurs décisions doivent être respectées sur le moment ; une contestation se fait uniquement par ticket, dans le calme.', important: true },
          { texte: 'Interpeller le staff en jeu pour contester une décision, l’insulter ou diffuser publiquement un échange privé est sanctionné.' },
          { texte: 'Un membre du staff qui joue son personnage est un joueur comme un autre : il est interdit de l’interpeller en tant que staff pendant une scène, sauf urgence.' },
          { texte: 'Le staff peut interrompre une scène à tout moment s’il juge qu’elle enfreint le règlement.' }
        ]
      },
      {
        id: 'micro',
        titre: 'Utilisation du microphone',
        articles: [
          { texte: 'Un microphone fonctionnel et de qualité correcte est obligatoire. Le RP se joue à la voix.', important: true },
          { texte: 'Les modificateurs de voix, la musique diffusée dans le micro et les bruits parasites volontaires sont interdits, sauf validation (personnage avec voix modifiée par un objet RP, par exemple).' },
          { texte: 'Le « soundboard » et les cris excessifs destinés à gêner les autres joueurs sont interdits.' },
          { texte: 'Les conversations HRP en vocal de proximité doivent être évitées. Le canal HRP prévu à cet effet doit être utilisé.' }
        ]
      },
      {
        id: 'personnages',
        titre: 'Création des personnages',
        articles: [
          { texte: 'L’âge minimum pour jouer sur le serveur est de {{age_minimum}}.', important: true },
          { texte: 'Chaque joueur peut posséder au maximum {{personnages_max}}. Les personnages d’un même joueur ne peuvent jamais interagir entre eux ni se transmettre de biens, d’argent ou d’informations.', important: true },
          { texte: 'Le nom et le prénom du personnage doivent être réalistes. Les noms de célébrités, de personnages de fiction, les jeux de mots et les noms à connotation offensante sont interdits.', exemple: 'Interdit : « Tony Montana », « Jean Bon », « Pablo Escobar ». Autorisé : « Lucas Moreau », « Elena Vasquez ».' },
          { texte: 'L’apparence du personnage doit rester réaliste et cohérente avec son histoire.' }
        ]
      },
      {
        id: 'coherence',
        titre: 'Cohérence des personnages RP',
        articles: [
          { texte: 'Le personnage doit avoir une histoire (background) cohérente et une personnalité stable. Ses évolutions doivent être justifiées par le RP.' },
          { texte: 'Il est interdit de changer de camp brutalement sans justification RP.', exemple: 'Un agent de la LSPD qui rejoint un gang le lendemain de sa démission sans aucune évolution RP n’est pas cohérent.' },
          { texte: 'Un personnage ne peut pas posséder de compétences irréalistes (pilote, médecin, hacker…) sans les avoir acquises en RP ou sans que cela figure dans un background validé.' }
        ]
      },
      {
        id: 'donnees',
        titre: 'Protection des informations personnelles',
        articles: [
          { texte: 'Il est strictement interdit de divulguer, rechercher ou partager les informations personnelles réelles d’un joueur (nom, adresse, photo, réseaux sociaux, adresse IP…).', important: true },
          { texte: 'Le doxxing, les menaces de doxxing et les tentatives d’accès aux comptes d’autres joueurs entraînent un bannissement définitif.', important: true },
          { texte: 'Les enregistrements vidéo sont autorisés à des fins de preuve ou de contenu. Leur diffusion dans le but de nuire à un joueur est interdite.' },
          { texte: 'Les données collectées par le serveur (identifiants, logs) sont utilisées uniquement pour la modération et ne sont jamais partagées.' }
        ]
      }
    ]
  },

  /* ======================================================================
     2. RÈGLEMENT HRP
     ====================================================================== */
  {
    id: 'hrp',
    titre: 'Règlement HRP',
    icone: 'headset',
    description: 'Tout ce qui se passe hors roleplay : communication, tickets, preuves et relations avec l’équipe.',
    sections: [
      {
        id: 'communication-hrp',
        titre: 'Communication hors RP',
        articles: [
          { texte: 'Le HRP en jeu doit rester exceptionnel et bref. Il est réservé aux problèmes techniques et aux urgences.', important: true },
          { texte: 'Le chat HRP (/ooc ou équivalent) ne doit jamais servir à transmettre des informations RP, à provoquer ou à débattre d’une scène.' },
          { texte: 'Les débats sur une scène se règlent après celle-ci, par ticket, et jamais pendant.' }
        ]
      },
      {
        id: 'tickets',
        titre: 'Tickets et signalements',
        articles: [
          { texte: 'Tout signalement doit être fait via un ticket sur le Discord officiel, dans un délai de {{delai_ticket}} après les faits.', important: true },
          { texte: 'Un ticket doit contenir : la date et l’heure, les identifiants des joueurs concernés, un résumé factuel et les preuves disponibles.' },
          { texte: 'Les faux signalements, les tickets abusifs ou répétés dans le but de nuire à un joueur sont sanctionnés.' },
          { texte: 'Le contenu d’un ticket est confidentiel : il est interdit de le publier ou de le partager.' }
        ]
      },
      {
        id: 'preuves',
        titre: 'Preuves et enregistrements',
        articles: [
          { texte: 'Les preuves vidéo doivent montrer au moins {{preuve_duree}} avant l’incident pour permettre au staff de comprendre le contexte.' },
          { texte: 'Les vidéos coupées, montées ou retouchées ne sont pas recevables.' },
          { texte: 'Il est fortement conseillé d’utiliser un logiciel d’enregistrement en continu (relecture instantanée) pour pouvoir fournir des preuves.' }
        ]
      },
      {
        id: 'comptes',
        titre: 'Comptes et identifiants',
        articles: [
          { texte: 'Un joueur ne peut utiliser qu’un seul compte (Rockstar, Steam, Discord). Le multi-compte est interdit.', important: true },
          { texte: 'Le partage, la vente ou le prêt de compte est interdit. Le titulaire du compte est responsable de tout ce qui est fait avec.' },
          { texte: 'Contourner un bannissement avec un autre compte entraîne un bannissement définitif de tous les comptes liés.', important: true }
        ]
      },
      {
        id: 'commerce-hrp',
        titre: 'Commerce hors jeu',
        articles: [
          { texte: 'La vente ou l’achat de biens du jeu (argent, véhicules, objets) contre de l’argent réel ou en dehors des canaux officiels est interdit.', important: true },
          { texte: 'Les avantages obtenus via la boutique officielle ne doivent jamais être utilisés pour humilier ou dominer d’autres joueurs.' }
        ]
      }
    ]
  },

  /* ======================================================================
     3. LEXIQUE RP
     ====================================================================== */
  {
    id: 'lexique',
    titre: 'Lexique RP',
    icone: 'book',
    type: 'lexique',
    description: 'Les termes indispensables du roleplay, expliqués simplement avec des exemples fictifs. Chaque comportement interdit est sanctionnable.',
    sections: [
      {
        id: 'lexique-immersion',
        titre: 'Immersion et cohérence',
        termes: [
          { terme: 'HRP', definition: 'Hors RolePlay. Désigne tout ce qui ne fait pas partie de l’histoire jouée : la vie réelle, les problèmes techniques, les discussions entre joueurs.', exemple: '« Désolé, mon micro a coupé » est une phrase HRP.' },
          { terme: 'Metagaming', definition: 'Utiliser en jeu une information obtenue hors jeu (stream, Discord, appel vocal, discussion HRP). Strictement interdit.', exemple: 'Vous voyez sur un stream qu’un gang prépare un braquage et vous prévenez la police avec votre personnage.' },
          { terme: 'Powergaming', definition: 'Réaliser une action impossible ou irréaliste dans la vie réelle, ou imposer une action sans laisser de chance à l’autre joueur.', exemple: 'Porter trois personnes en même temps, ou rouler en voiture de sport en montagne comme sur une autoroute.' },
          { terme: 'Force RP', definition: 'Forcer un joueur à subir une action ou une scène sans lui laisser la possibilité de réagir.', exemple: 'Écrire « /me te menotte » alors que l’autre joueur s’enfuit déjà.' },
          { terme: 'Fail RP', definition: 'Action qui casse l’immersion ou est incohérente avec le personnage ou la situation.', exemple: 'Sortir d’un hôpital après une fusillade et aller danser en boîte comme si de rien n’était.' },
          { terme: 'Win RP', definition: 'Chercher à gagner une scène à tout prix au lieu de la jouer, quitte à la rendre incohérente.', exemple: 'Refuser toute conséquence et inventer en permanence des justifications pour ne jamais perdre.' },
          { terme: 'Mixing', definition: 'Mélanger le HRP et le RP : utiliser des termes HRP en jeu ou des faits RP dans la vie réelle.', exemple: 'Dire « attends je reboot » en pleine conversation RP au lieu de jouer une excuse cohérente.' },
          { terme: 'Fair-play', definition: 'Attitude qui consiste à jouer pour l’histoire et pour les autres, à accepter de perdre et à laisser une chance à chacun.', exemple: 'Laisser à un otage le temps de parler au négociateur plutôt que d’enchaîner les actions.' }
        ]
      },
      {
        id: 'lexique-peur',
        titre: 'Peur et douleur',
        termes: [
          { terme: 'Fear RP', definition: 'Obligation de jouer la peur de son personnage face à un danger réel (arme pointée, infériorité numérique, menace crédible).', exemple: 'Seul face à trois individus armés, votre personnage obéit au lieu de dégainer.' },
          { terme: 'No Fear', definition: 'Absence de Fear RP : le personnage ignore un danger évident. Interdit.', exemple: 'Insulter un homme qui vous braque une arme sur la tempe.' },
          { terme: 'Pain RP', definition: 'Obligation de jouer la douleur de ses blessures, même après les soins, de manière réaliste.', exemple: 'Après une balle dans la jambe, votre personnage boite et ne peut pas courir pendant plusieurs heures RP.' }
        ]
      },
      {
        id: 'lexique-combat',
        titre: 'Violence et combats',
        termes: [
          { terme: 'Free Kill', definition: 'Tuer ou blesser un joueur sans raison RP valable ni interaction préalable. Strictement interdit.', exemple: 'Tirer sur un passant parce qu’il vous a regardé.' },
          { terme: 'Car Kill', definition: 'Utiliser un véhicule comme une arme pour écraser volontairement un joueur, sans justification exceptionnelle validée.', exemple: 'Foncer sur un groupe de joueurs à pied pour les mettre à terre.' },
          { terme: 'Revenge Kill', definition: 'Se venger d’un joueur après être revenu à la vie suite à sa mort, en utilisant les souvenirs de la scène. Interdit.', exemple: 'Retourner tuer la personne qui vous a abattu juste après votre réanimation.' },
          { terme: 'Mass RP', definition: 'Prendre en compte la population civile (PNJ) présente dans la scène : on n’agit pas en public comme dans une rue vide.', exemple: 'Ne pas déclencher une fusillade en plein centre-ville à midi sans se soucier des témoins.' },
          { terme: 'Cop Bait', definition: 'Provoquer volontairement les forces de l’ordre sans raison RP pour déclencher une course-poursuite. Interdit.', exemple: 'Rouler en rond devant le commissariat en klaxonnant pour attirer les agents.' }
        ]
      },
      {
        id: 'lexique-mort',
        titre: 'Mort, déconnexion et scènes',
        termes: [
          { terme: 'New Life Rule (NLR)', definition: 'Après une mort (réanimation impossible), le personnage oublie les circonstances de la scène et ne peut pas y retourner pendant {{nlr_duree}}.', exemple: 'Abattu près du port, vous ne pouvez pas revenir au port pendant la durée de la NLR ni désigner vos agresseurs.' },
          { terme: 'Combat Logging', definition: 'Se déconnecter pendant une scène pour éviter ses conséquences. Interdit.', exemple: 'Quitter le jeu au moment où la police vous menotte.' },
          { terme: 'Stream Sniping', definition: 'Regarder le stream d’un joueur pour le localiser ou connaître ses intentions. Forme grave de metagaming.', exemple: 'Suivre le live d’un chef de gang pour savoir où se trouve sa planque.' },
          { terme: 'Refus de scène', definition: 'Refuser de jouer une scène légitime en l’ignorant, en partant sans justification ou en la sabotant. Interdit, sauf si la scène est elle-même contraire au règlement.', exemple: 'Rester impassible et partir en courant pendant un contrôle de police sans aucune interaction.' }
        ]
      }
    ]
  },

  /* ======================================================================
     4. RÈGLEMENT RP
     ====================================================================== */
  {
    id: 'rp',
    titre: 'Règlement RP',
    icone: 'users',
    description: 'Les règles qui encadrent l’incarnation de votre personnage et le déroulement de toutes les interactions roleplay.',
    sections: [
      {
        id: 'principes-rp',
        titre: 'Principes fondamentaux',
        articles: [
          { texte: 'Le metagaming, le powergaming, le force RP, le no fear, le free kill, le car kill et le revenge kill sont interdits. Leurs définitions figurent dans le lexique RP.', important: true },
          { texte: 'La qualité de la scène prime sur la victoire. Perdre une scène fait partie du jeu et peut ouvrir de nouvelles histoires.' },
          { texte: 'Chaque action doit avoir une motivation RP compréhensible par les autres joueurs.' }
        ]
      },
      {
        id: 'fear-pain',
        titre: 'Fear RP et Pain RP',
        articles: [
          { texte: 'Le Fear RP est obligatoire dès qu’une menace crédible pèse sur la vie du personnage.', important: true },
          { texte: 'Le Pain RP est obligatoire après toute blessure : le personnage ne reprend pas une activité normale immédiatement après des soins.', exemple: 'Après une réanimation, votre personnage évite les efforts physiques, les combats et la conduite sportive pendant un moment.' },
          { texte: 'Une arme blanche ou une arme à feu pointée à courte distance impose le Fear RP, même si votre personnage est armé.' }
        ]
      },
      {
        id: 'vehicules',
        titre: 'Conduite et véhicules',
        articles: [
          { texte: 'La conduite doit rester réaliste : un véhicule de ville ne gravit pas une montagne, une voiture de sport ne roule pas en tout-terrain.' },
          { texte: 'Après un accident violent, le personnage doit jouer ses blessures (Pain RP) et l’état du véhicule.' },
          { texte: 'Il est interdit de sortir d’un véhicule en mouvement à grande vitesse sans conséquence RP.' },
          { texte: 'Les véhicules volés doivent être utilisés de manière cohérente et ne pas être conservés indéfiniment.' }
        ]
      },
      {
        id: 'interactions',
        titre: 'Interactions et /me',
        articles: [
          { texte: 'Les commandes /me et /do servent à décrire des actions ou des éléments que le jeu ne permet pas de représenter. Elles doivent être claires, courtes et laisser une possibilité de réponse à l’autre joueur.' },
          { texte: 'Un /me ne peut jamais imposer un résultat.', exemple: 'Correct : « /me tente d’attraper le sac ». Incorrect : « /me arrache le sac et l’assomme ».' },
          { texte: 'Les fouilles se font en RP, avec un /me descriptif et en laissant l’autre joueur réagir.' }
        ]
      },
      {
        id: 'zones',
        titre: 'Zones et lieux sensibles',
        articles: [
          { texte: 'Les safe zones (hôpital, commissariat, mairie, zones de spawn, auto-école) interdisent toute action agressive.', important: true },
          { texte: 'Les intérieurs privés (appartements, entreprises) ne peuvent être pénétrés de force que dans le cadre d’une scène cohérente et, pour certaines actions, validée par le staff.' },
          { texte: 'Les zones isolées n’autorisent pas pour autant le free kill : la règle du motif RP s’applique partout.' }
        ]
      }
    ]
  },

  /* ======================================================================
     5. RÈGLEMENT LÉGAL
     ====================================================================== */
  {
    id: 'legal',
    titre: 'Règlement légal',
    icone: 'briefcase',
    description: 'Les règles applicables à tous les joueurs exerçant une activité légale : emplois, services publics et métiers whitelist.',
    sections: [
      {
        id: 'pro',
        titre: 'Comportement professionnel',
        articles: [
          { texte: 'Un employé en service représente son entreprise : il doit adopter une tenue et un comportement adaptés à son métier.' },
          { texte: 'Il est interdit d’utiliser un métier uniquement pour farmer de l’argent sans aucune interaction RP.', important: true },
          { texte: 'La prise de service et la fin de service doivent être cohérentes (passage au vestiaire, véhicule rendu, tenue changée).' }
        ]
      },
      {
        id: 'hierarchie-legal',
        titre: 'Respect de la hiérarchie',
        articles: [
          { texte: 'Les décisions du patron ou du responsable sont appliquées en RP. Un désaccord se règle par le dialogue RP, la démission ou, en cas d’abus HRP, par ticket.' },
          { texte: 'Les promotions doivent reposer sur l’activité et l’implication RP, et non sur des liens d’amitié HRP.' }
        ]
      },
      {
        id: 'gestion-entreprise',
        titre: 'Gestion des entreprises',
        articles: [
          { texte: 'Un patron doit faire vivre son entreprise : ouverture régulière, recrutements, événements. Une entreprise inactive peut être reprise par la direction.', important: true },
          { texte: 'Le patron est responsable du comportement de ses employés durant leur service.' }
        ]
      },
      {
        id: 'recrutement',
        titre: 'Recrutement et licenciement',
        articles: [
          { texte: 'Les recrutements se font en RP (CV, entretien, période d’essai). Embaucher un ami sans aucune scène est interdit.' },
          { texte: 'Un licenciement doit être motivé par une raison RP. Il ne peut pas servir de sanction HRP ni de règlement de compte personnel.' },
          { texte: 'Un employé licencié doit restituer immédiatement les biens, tenues et véhicules de l’entreprise.' }
        ]
      },
      {
        id: 'comptes-pro',
        titre: 'Comptes professionnels',
        articles: [
          { texte: 'L’argent de l’entreprise appartient à l’entreprise. Le retirer à des fins personnelles sans justification RP est considéré comme un abus.', important: true },
          { texte: 'Les transactions importantes doivent pouvoir être justifiées par le RP en cas de contrôle du staff.' },
          { texte: 'Vider le compte d’une entreprise avant de la quitter est interdit et entraîne le remboursement intégral.' }
        ]
      },
      {
        id: 'vehicules-service',
        titre: 'Véhicules de service',
        articles: [
          { texte: 'Les véhicules de service sont réservés au cadre professionnel. Ils ne peuvent pas être utilisés pour des activités personnelles ou illégales.' },
          { texte: 'Les véhicules de service doivent être restitués au garage de l’entreprise après usage.' }
        ]
      },
      {
        id: 'facturation',
        titre: 'Facturation',
        articles: [
          { texte: 'Une facture doit correspondre à un service ou un bien réellement fourni en RP et à un montant cohérent avec la grille tarifaire de l’entreprise.', important: true },
          { texte: 'Toute facture supérieure à {{facture_justification}} doit pouvoir être justifiée auprès du staff.' },
          { texte: 'Les factures abusives, fictives ou envoyées sans scène sont interdites.', exemple: 'Envoyer une facture de 10 000 $ à un client pour une simple réparation de pneu est abusif.' }
        ]
      },
      {
        id: 'corruption-legal',
        titre: 'Corruption RP',
        articles: [
          { texte: 'La corruption est autorisée en tant que scène RP, à condition qu’elle reste crédible, progressive et discrète.' },
          { texte: 'La corruption ne peut jamais servir à contourner les mécaniques du jeu (accès à des armes de service, sortie illimitée d’argent, etc.).' }
        ]
      },
      {
        id: 'conflits-entreprises',
        titre: 'Conflits entre entreprises',
        articles: [
          { texte: 'La concurrence entre entreprises doit rester RP : publicité, prix, qualité de service. Le sabotage HRP est interdit.' },
          { texte: 'Un conflit qui dégénère entre deux entreprises doit être signalé au staff afin qu’une solution RP soit trouvée.' }
        ]
      },
      {
        id: 'abus-pro',
        titre: 'Abus des fonctionnalités professionnelles',
        articles: [
          { texte: 'L’utilisation des menus et outils d’un métier (craft, garage, stock, annonces) en dehors de leur usage prévu est interdite.', important: true },
          { texte: 'Revendre en boucle des biens de l’entreprise pour générer de l’argent sans RP est considéré comme de l’exploitation.' }
        ]
      }
    ]
  },

  /* ======================================================================
     6. RÈGLEMENT ENTREPRISES
     ====================================================================== */
  {
    id: 'entreprises',
    titre: 'Règlement entreprises',
    icone: 'building',
    description: 'Création, fonctionnement et cession des entreprises privées de la ville.',
    sections: [
      {
        id: 'creation-entreprise',
        titre: 'Création d’une entreprise',
        articles: [
          { texte: 'Toute création d’entreprise passe par une candidature sur le Discord officiel, comprenant : le concept, l’intérêt RP pour la ville, la grille tarifaire et l’organisation prévue.', important: true },
          { texte: 'La direction valide les projets en fonction des besoins de la ville et de l’activité du candidat.' },
          { texte: 'Le patron doit être un joueur actif, avec un personnage cohérent et sans sanction grave récente.' }
        ]
      },
      {
        id: 'activite',
        titre: 'Activité et ouvertures',
        articles: [
          { texte: 'Une entreprise doit être ouverte régulièrement et annoncer ses ouvertures en RP.' },
          { texte: 'Une entreprise inactive pendant une période prolongée sans justification peut être retirée à son patron après avertissement.' }
        ]
      },
      {
        id: 'cession',
        titre: 'Cession et fermeture',
        articles: [
          { texte: 'La revente ou la cession d’une entreprise doit être validée par la direction.' },
          { texte: 'La vente d’une entreprise contre de l’argent réel est strictement interdite.', important: true },
          { texte: 'En cas de fermeture, les fonds et biens sont gérés par la direction selon la situation.' }
        ]
      },
      {
        id: 'evenements',
        titre: 'Événements',
        articles: [
          { texte: 'Les entreprises peuvent organiser des événements publics. Les événements importants doivent être annoncés au staff au préalable.' },
          { texte: 'Un événement ne peut pas servir de piège pour une action illégale sans validation du staff.' }
        ]
      }
    ]
  },

  /* ======================================================================
     7. RÈGLEMENT LSPD / BCSO
     ====================================================================== */
  {
    id: 'police',
    titre: 'Règlement LSPD / BCSO',
    icone: 'shieldStar',
    description: 'Règles applicables aux forces de l’ordre fictives du serveur : Los Santos Police Department et Blaine County Sheriff’s Office.',
    sections: [
      {
        id: 'hierarchie-police',
        titre: 'Respect de la hiérarchie',
        articles: [
          { texte: 'Les forces de l’ordre fonctionnent selon une chaîne de commandement stricte. Les ordres d’un supérieur sont appliqués en intervention.', important: true },
          { texte: 'Les grades sont attribués par le commandement en fonction de l’ancienneté, de l’activité et de la qualité du RP.' },
          { texte: 'Le LSPD intervient principalement en ville, le BCSO dans le comté. Les interventions conjointes sont coordonnées par les supérieurs présents.' }
        ]
      },
      {
        id: 'comportement-service',
        titre: 'Comportement en service',
        articles: [
          { texte: 'Un agent en service porte l’uniforme réglementaire et utilise les véhicules de service.' },
          { texte: 'Il est interdit de quitter son service pour éviter une scène ou de prendre son service uniquement pour une affaire personnelle.' },
          { texte: 'Le ton doit rester professionnel, même face à des citoyens provocateurs.' }
        ]
      },
      {
        id: 'citoyens',
        titre: 'Respect des citoyens',
        articles: [
          { texte: 'Les citoyens doivent être traités avec respect. Les insultes, humiliations et violences gratuites sont interdites.', important: true },
          { texte: 'Les contrôles doivent être motivés par une raison RP (infraction, signalement, comportement suspect).' }
        ]
      },
      {
        id: 'arrestations',
        titre: 'Encadrement des arrestations',
        articles: [
          { texte: 'Une arrestation se déroule en RP : annonce de l’interpellation, menottage, lecture des droits, transport, fouille et rédaction du rapport.', important: true },
          { texte: 'La durée de détention doit être proportionnée aux faits reprochés et respecter le code pénal du serveur.' },
          { texte: 'Le suspect menotté ne peut pas être laissé sans surveillance ni abandonné.' }
        ]
      },
      {
        id: 'droits',
        titre: 'Droits des personnages',
        articles: [
          { texte: 'Tout suspect dispose du droit de garder le silence, du droit à un avocat et du droit à des soins médicaux.', important: true },
          { texte: 'Un suspect blessé doit être pris en charge par les EMS avant tout interrogatoire.' }
        ]
      },
      {
        id: 'proportionnalite',
        titre: 'Proportionnalité des interventions',
        articles: [
          { texte: 'L’usage de la force doit être proportionné à la menace : présence, verbalisation, contrôle physique, arme non létale, arme létale.', important: true },
          { texte: 'Le tir sur un véhicule en fuite ou sur un suspect non armé est interdit, sauf danger immédiat pour la vie d’autrui.', exemple: 'Un conducteur qui grille un feu rouge n’est pas une menace justifiant l’usage d’une arme.' }
        ]
      },
      {
        id: 'equipements',
        titre: 'Équipements en jeu',
        articles: [
          { texte: 'Les armes, munitions et équipements de service ne doivent jamais quitter le cadre du service. Leur transmission à un civil est interdite.', important: true },
          { texte: 'Les outils de recherche (fichiers, radars, plaques) ne peuvent être utilisés qu’en service et pour un motif RP.' }
        ]
      },
      {
        id: 'fairplay-police',
        titre: 'Fair-play',
        articles: [
          { texte: 'Les forces de l’ordre doivent laisser une chance aux criminels de jouer leur scène. Le but n’est pas de gagner mais de créer une histoire.' },
          { texte: 'Le nombre d’agents engagés doit être cohérent avec la situation : déployer toute la police pour un vol de supérette est disproportionné.' }
        ]
      },
      {
        id: 'abus-pouvoir',
        titre: 'Abus de pouvoir',
        articles: [
          { texte: 'Utiliser son statut pour harceler un joueur, régler un conflit personnel ou obtenir des avantages est sanctionné en RP et en HRP.', important: true },
          { texte: 'Le staff peut retirer un joueur des forces de l’ordre en cas d’abus répétés.' }
        ]
      },
      {
        id: 'corruption-police',
        titre: 'Corruption RP',
        articles: [
          { texte: 'La corruption d’un agent est autorisée uniquement en tant que scène RP progressive, crédible et validée par le commandement concerné.' },
          { texte: 'Un agent corrompu ne peut pas fournir de matériel de service ni d’informations HRP.' }
        ]
      },
      {
        id: 'plaintes',
        titre: 'Gestion des plaintes',
        articles: [
          { texte: 'Les plaintes RP contre un agent sont déposées au commissariat et traitées par la hiérarchie en RP.' },
          { texte: 'Les problèmes HRP (abus, non-respect du règlement) sont traités par ticket auprès du staff.' }
        ]
      }
    ]
  },

  /* ======================================================================
     8. RÈGLEMENT EMS
     ====================================================================== */
  {
    id: 'ems',
    titre: 'Règlement EMS',
    icone: 'heartPulse',
    description: 'Règles applicables aux services médicaux d’urgence fictifs de la ville.',
    sections: [
      {
        id: 'neutralite',
        titre: 'Neutralité',
        articles: [
          { texte: 'Les EMS sont neutres : ils soignent tous les patients, quels que soient leur camp, leur passé ou leur affiliation.', important: true },
          { texte: 'Il est interdit à un EMS en service de participer à une action illégale, de transmettre des informations à un gang ou à la police en dehors du cadre légal.' },
          { texte: 'Les EMS ne peuvent pas être pris pour cible pendant qu’ils soignent, sauf scène exceptionnelle validée par le staff.', important: true }
        ]
      },
      {
        id: 'patients',
        titre: 'Respect des patients',
        articles: [
          { texte: 'Les patients doivent être traités avec respect et professionnalisme.' },
          { texte: 'Les soins sont joués en RP : diagnostic, explication des gestes, prescription et conseils.' }
        ]
      },
      {
        id: 'pro-ems',
        titre: 'Comportement professionnel',
        articles: [
          { texte: 'La tenue et le comportement doivent être adaptés au service médical.' },
          { texte: 'Prendre son service uniquement pour se soigner soi-même ou soigner ses amis est interdit.' }
        ]
      },
      {
        id: 'confidentialite',
        titre: 'Confidentialité RP',
        articles: [
          { texte: 'Le secret médical s’applique : les informations sur un patient ne peuvent être divulguées qu’avec son accord ou sur réquisition légale RP.' }
        ]
      },
      {
        id: 'hierarchie-ems',
        titre: 'Respect de la hiérarchie',
        articles: [
          { texte: 'Les décisions du chef de service et des supérieurs sont appliquées en intervention.' },
          { texte: 'Les formations internes doivent être suivies avant d’effectuer certains actes (chirurgie, hélicoptère, etc.).' }
        ]
      },
      {
        id: 'vehicules-ems',
        titre: 'Véhicules médicaux',
        articles: [
          { texte: 'Les ambulances et l’hélicoptère médical sont réservés aux interventions. Leur usage personnel est interdit.' },
          { texte: 'Les sirènes et gyrophares ne sont utilisés qu’en intervention d’urgence.' }
        ]
      },
      {
        id: 'scenes-medicales',
        titre: 'Scènes médicales',
        articles: [
          { texte: 'Sur une scène dangereuse (fusillade en cours), les EMS attendent que la zone soit sécurisée avant d’intervenir.', important: true },
          { texte: 'Le temps d’attente avant réapparition à l’hôpital lorsqu’aucun EMS n’est disponible est de {{coma_duree}}.' },
          { texte: 'Un patient inconscient ne parle pas et n’utilise pas son téléphone.' }
        ]
      },
      {
        id: 'reanimation',
        titre: 'Abus de réanimation',
        articles: [
          { texte: 'Il est interdit de réanimer un joueur pour lui permettre de reprendre immédiatement le combat.', important: true },
          { texte: 'La réanimation ne peut pas être utilisée pour contourner une mort RP validée.' },
          { texte: 'Les kits de soin et objets médicaux doivent être utilisés de manière réaliste et non en plein échange de tirs.' }
        ]
      },
      {
        id: 'pain-ems',
        titre: 'Respect du Pain RP',
        articles: [
          { texte: 'Les EMS indiquent au patient la nature de ses blessures et les consignes à respecter (repos, béquilles, interdiction de conduire).' },
          { texte: 'Le patient doit respecter ces consignes dans son RP.', exemple: 'Un patient opéré d’une fracture ne peut pas reprendre une course-poursuite à pied dans l’heure qui suit.' }
        ]
      }
    ]
  },

  /* ======================================================================
     9. RÈGLEMENT ILLÉGAL
     ====================================================================== */
  {
    id: 'illegal',
    titre: 'Règlement illégal',
    icone: 'moon',
    description: 'Ce règlement encadre exclusivement les mécaniques et scènes illégales fictives du jeu GTA RP. Il ne décrit aucune pratique applicable dans la réalité.',
    sections: [
      {
        id: 'cadre-illegal',
        titre: 'Encadrement des activités illégales',
        articles: [
          { texte: 'Toute activité illégale est une activité fictive dans le cadre du jeu. Elle doit apporter du RP aux autres joueurs et non uniquement de l’argent.', important: true },
          { texte: 'Les activités illégales se font via les mécaniques prévues par le serveur. L’utilisation détournée de mécaniques légales est interdite.' },
          { texte: 'L’apologie de crimes réels, la reproduction d’événements tragiques réels et le terrorisme sont strictement interdits.', important: true }
        ]
      },
      {
        id: 'creation-orga-illegal',
        titre: 'Conditions de création d’une organisation',
        articles: [
          { texte: 'La création d’un groupe illégal se fait par candidature sur le Discord (voir les catégories Gangs, Organisations et MC).' },
          { texte: 'Un groupe non validé ne peut pas revendiquer de territoire, déclarer de conflit ni accéder aux activités réservées.' }
        ]
      },
      {
        id: 'coherence-illegal',
        titre: 'Cohérence des scènes illégales',
        articles: [
          { texte: 'Une scène illégale doit avoir une préparation et une motivation RP crédibles.' },
          { texte: 'Les actions illégales doivent prendre en compte le Mass RP : témoins, caméras, horaires.' }
        ]
      },
      {
        id: 'fairplay-orgas',
        titre: 'Fair-play entre organisations',
        articles: [
          { texte: 'Les organisations doivent privilégier le RP (négociation, intimidation, accords) à la violence systématique.' },
          { texte: 'Une organisation ne peut pas attaquer un groupe dont les membres sont en infériorité numérique écrasante sans motif RP fort.' }
        ]
      },
      {
        id: 'conflits-illegal',
        titre: 'Encadrement des conflits RP',
        articles: [
          { texte: 'Un conflit armé entre groupes doit être déclaré et validé par le staff, avec une justification RP.', important: true },
          { texte: 'Un conflit dure au maximum {{conflit_duree_max}}. Un nouveau conflit entre les mêmes groupes ne peut pas être ouvert avant {{delai_entre_conflits}}.' },
          { texte: 'Les civils, EMS et entreprises légales ne doivent pas être impliqués dans un conflit sans leur participation volontaire.' }
        ]
      },
      {
        id: 'braquages',
        titre: 'Scènes de braquage fictives',
        articles: [
          { texte: 'Un braquage nécessite un nombre minimum d’agents en service : supérette {{police_superette}}, banque Fleeca {{police_fleeca}}, bijouterie {{police_bijouterie}}, banque centrale {{police_banque}}.', important: true },
          { texte: 'Nombre maximum de participants côté braqueurs : supérette {{braqueurs_superette}}, Fleeca {{braqueurs_fleeca}}, bijouterie {{braqueurs_bijouterie}}, banque centrale {{braqueurs_banque}}.' },
          { texte: 'Un délai de {{delai_entre_braquages}} doit être respecté entre deux braquages sur l’ensemble du serveur.' },
          { texte: 'Le braquage doit laisser place à une négociation RP avec les forces de l’ordre. Ouvrir le feu dès l’arrivée de la police sans échange est interdit.', important: true },
          { texte: 'Les gros braquages (banque centrale) doivent être annoncés au staff au préalable.' }
        ]
      },
      {
        id: 'otages',
        titre: 'Prises d’otages fictives',
        articles: [
          { texte: 'Le nombre d’otages est limité à {{otages_max}} par scène.', important: true },
          { texte: 'Un otage ne peut pas être un complice (faux otage), un agent de police en service ni un EMS en intervention.', important: true },
          { texte: 'L’otage doit être traité de manière à pouvoir jouer la scène. Il ne peut pas être exécuté sans motif RP majeur validé.' },
          { texte: 'Le joueur pris en otage doit respecter le Fear RP, mais garde le droit de jouer son personnage (négocier, paniquer, implorer).' }
        ]
      },
      {
        id: 'fear-pain-illegal',
        titre: 'Respect du Fear RP et du Pain RP',
        articles: [
          { texte: 'Les membres d’organisations illégales sont soumis au Fear RP comme tous les personnages, y compris face à la police.' },
          { texte: 'Après une blessure, un membre d’organisation ne peut pas reprendre immédiatement un affrontement.' }
        ]
      },
      {
        id: 'provocations',
        titre: 'Provocations abusives',
        articles: [
          { texte: 'Les provocations répétées visant uniquement à déclencher un affrontement sont interdites.', exemple: 'Passer chaque soir devant le territoire d’un gang en insultant ses membres pour provoquer une fusillade.' },
          { texte: 'Le cop bait est interdit.' }
        ]
      },
      {
        id: 'nouveaux-joueurs',
        titre: 'Protection des nouveaux joueurs',
        articles: [
          { texte: 'Les nouveaux joueurs sont protégés pendant leurs {{protection_nouveaux}} : ils ne peuvent pas être braqués, kidnappés ni impliqués de force dans une scène illégale.', important: true },
          { texte: 'Recruter un nouveau joueur dans une activité illégale est autorisé, à condition de lui laisser le temps de découvrir le serveur.' }
        ]
      },
      {
        id: 'harcelement-illegal',
        titre: 'Interdiction du harcèlement',
        articles: [
          { texte: 'Cibler à répétition le même joueur ou le même groupe sans évolution RP est assimilé à du harcèlement.' },
          { texte: 'Le racket d’un joueur doit rester ponctuel et proportionné ; il ne peut pas le mettre en faillite.' }
        ]
      },
      {
        id: 'alliances-illegal',
        titre: 'Limites des alliances',
        articles: [
          { texte: 'Chaque groupe peut conclure au maximum {{alliances_max}}. Les alliances doivent être déclarées au staff.', important: true },
          { texte: 'Les alliances secrètes destinées à créer un rapport de force écrasant sont interdites.' }
        ]
      },
      {
        id: 'consentement',
        titre: 'Limites et consentement des participants',
        articles: [
          { texte: 'Les scènes de torture graphique, de violence sexuelle et de mutilation sont interdites, même avec accord des joueurs.', important: true },
          { texte: 'Un joueur peut signaler en HRP qu’une scène le met mal à l’aise. Les participants doivent alors adapter ou interrompre la scène.' },
          { texte: 'Les kidnappings doivent rester courts et laisser l’otage participer à la scène.' }
        ]
      },
      {
        id: 'litiges',
        titre: 'Intervention du staff en cas de litige',
        articles: [
          { texte: 'En cas de désaccord pendant une scène, celle-ci continue et le litige est traité ensuite par ticket, sauf infraction grave.' },
          { texte: 'Le staff peut annuler une scène, restituer des biens ou sanctionner les participants si le règlement n’a pas été respecté.' }
        ]
      }
    ]
  },

  /* ======================================================================
     10. RÈGLEMENT GANGS
     ====================================================================== */
  {
    id: 'gangs',
    titre: 'Règlement gangs',
    icone: 'flame',
    description: 'Règles propres aux gangs de rue fictifs : quartiers, couleurs et vie de groupe.',
    sections: [
      {
        id: 'creation-gang',
        titre: 'Conditions de création',
        articles: [
          { texte: 'Un gang doit compter entre {{gang_membres}}. Le serveur accueille au maximum {{gangs_max_serveur}} simultanément.', important: true },
          { texte: 'Le dossier de création comprend : le nom, l’histoire, le quartier revendiqué, les couleurs, la hiérarchie et la liste des membres fondateurs.' }
        ]
      },
      {
        id: 'validation-gang',
        titre: 'Validation par le staff',
        articles: [
          { texte: 'Le staff étudie chaque dossier et peut demander un entretien avec les fondateurs.' },
          { texte: 'Un gang validé entre en période probatoire de {{periode_probatoire}} durant laquelle il ne peut pas déclarer de conflit.' }
        ]
      },
      {
        id: 'background-gang',
        titre: 'Cohérence du background',
        articles: [
          { texte: 'L’histoire du gang doit être cohérente avec la ville et son quartier. Les gangs inspirés de groupes réels doivent rester fictifs et ne pas en faire l’apologie.' }
        ]
      },
      {
        id: 'hierarchie-gang',
        titre: 'Hiérarchie',
        articles: [
          { texte: 'Chaque gang désigne un leader et un bras droit, référents auprès du staff.' },
          { texte: 'Un changement de leader doit être signalé au staff.' }
        ]
      },
      {
        id: 'membres-gang',
        titre: 'Gestion des membres',
        articles: [
          { texte: 'Les recrutements se font en RP. La liste des membres est mise à jour auprès du staff.' },
          { texte: 'Un membre qui quitte le gang perd l’accès aux ressources du groupe. Les représailles doivent rester RP et proportionnées.' }
        ]
      },
      {
        id: 'identite-gang',
        titre: 'Identité visuelle',
        articles: [
          { texte: 'Le gang possède une couleur et une tenue reconnaissables. Il est interdit d’usurper les couleurs d’un autre gang sans motif RP.' }
        ]
      },
      {
        id: 'respect-gang',
        titre: 'Respect des autres organisations',
        articles: [
          { texte: 'Le territoire d’un gang doit être respecté. Une incursion doit avoir une justification RP.' }
        ]
      },
      {
        id: 'conflits-gang',
        titre: 'Gestion des conflits RP',
        articles: [
          { texte: 'Les conflits suivent les règles de la catégorie « Règlement illégal » : déclaration, validation, durée limitée.' }
        ]
      },
      {
        id: 'alliances-gang',
        titre: 'Alliances',
        articles: [
          { texte: 'Les alliances sont limitées à {{alliances_max}} et doivent être déclarées.' }
        ]
      },
      {
        id: 'dissolution-gang',
        titre: 'Dissolution',
        articles: [
          { texte: 'Un gang peut être dissous à la demande de son leader, pour inactivité ou par décision du staff.' },
          { texte: 'Les anciens membres ne peuvent pas recréer un groupe illégal avant {{delai_recreation_orga}}.' }
        ]
      },
      {
        id: 'sanctions-gang',
        titre: 'Sanctions collectives',
        articles: [
          { texte: 'Lorsque plusieurs membres enfreignent le règlement lors d’une même scène, le gang entier peut être sanctionné (avertissement de groupe, gel des activités, dissolution).', important: true }
        ]
      }
    ]
  },

  /* ======================================================================
     11. RÈGLEMENT ORGANISATIONS
     ====================================================================== */
  {
    id: 'organisations',
    titre: 'Règlement organisations',
    icone: 'network',
    description: 'Règles propres aux organisations criminelles fictives structurées (cartels, familles, réseaux).',
    sections: [
      {
        id: 'creation-orga',
        titre: 'Conditions de création',
        articles: [
          { texte: 'Une organisation doit compter entre {{orga_membres}}.', important: true },
          { texte: 'Le dossier comprend : le nom, l’histoire, les activités fictives envisagées, la hiérarchie, la zone d’influence et les membres fondateurs.' },
          { texte: 'Les fondateurs doivent disposer d’une expérience RP significative sur le serveur.' }
        ]
      },
      {
        id: 'validation-orga',
        titre: 'Validation par le staff',
        articles: [
          { texte: 'Le staff valide les organisations selon l’équilibre du serveur et la qualité du projet.' },
          { texte: 'Une période probatoire de {{periode_probatoire}} s’applique après validation.' }
        ]
      },
      {
        id: 'background-orga',
        titre: 'Cohérence du background',
        articles: [
          { texte: 'Une organisation se construit dans la discrétion : elle n’affiche pas publiquement ses activités.' },
          { texte: 'Son influence doit se développer progressivement, par le RP.' }
        ]
      },
      {
        id: 'hierarchie-orga',
        titre: 'Hiérarchie',
        articles: [
          { texte: 'L’organisation définit une hiérarchie claire, avec un dirigeant et des responsables identifiés auprès du staff.' }
        ]
      },
      {
        id: 'membres-orga',
        titre: 'Gestion des membres',
        articles: [
          { texte: 'Les recrutements sont progressifs et justifiés par le RP. Les listes sont tenues à jour auprès du staff.' }
        ]
      },
      {
        id: 'identite-orga',
        titre: 'Identité visuelle',
        articles: [
          { texte: 'L’organisation peut avoir un signe distinctif discret (bijou, véhicule, tenue). Il ne doit pas copier celui d’un autre groupe.' }
        ]
      },
      {
        id: 'respect-orga',
        titre: 'Respect des autres organisations',
        articles: [
          { texte: 'Les relations entre organisations reposent d’abord sur la négociation et les accords RP.' }
        ]
      },
      {
        id: 'conflits-orga',
        titre: 'Gestion des conflits RP',
        articles: [
          { texte: 'Tout conflit est déclaré et validé par le staff, conformément au règlement illégal.' }
        ]
      },
      {
        id: 'alliances-orga',
        titre: 'Alliances',
        articles: [
          { texte: 'Les alliances sont limitées à {{alliances_max}} et doivent être déclarées.' }
        ]
      },
      {
        id: 'dissolution-orga',
        titre: 'Dissolution',
        articles: [
          { texte: 'Une organisation peut être dissoute à sa demande, pour inactivité ou sur décision du staff. Ses biens illégaux sont alors retirés.' }
        ]
      },
      {
        id: 'sanctions-orga',
        titre: 'Sanctions collectives',
        articles: [
          { texte: 'Les infractions commises collectivement engagent l’organisation entière.', important: true }
        ]
      }
    ]
  },

  /* ======================================================================
     12. RÈGLEMENT MC
     ====================================================================== */
  {
    id: 'mc',
    titre: 'Règlement MC',
    icone: 'bike',
    description: 'Règles propres aux clubs de motards (Motorcycle Clubs) fictifs.',
    sections: [
      {
        id: 'creation-mc',
        titre: 'Conditions de création',
        articles: [
          { texte: 'Un MC doit compter entre {{mc_membres}}. Tous les membres possèdent une moto et le permis correspondant en RP.', important: true },
          { texte: 'Le dossier comprend : le nom, l’emblème (patch), le chapitre, l’histoire, la hiérarchie et le local.' }
        ]
      },
      {
        id: 'validation-mc',
        titre: 'Validation par le staff',
        articles: [
          { texte: 'Le staff valide les MC selon la qualité du projet. Une période probatoire de {{periode_probatoire}} s’applique.' }
        ]
      },
      {
        id: 'background-mc',
        titre: 'Cohérence du background',
        articles: [
          { texte: 'La culture du club (fraternité, règles internes, rassemblements) doit être jouée. Un MC n’est pas un gang à moto.' }
        ]
      },
      {
        id: 'hierarchie-mc',
        titre: 'Hiérarchie',
        articles: [
          { texte: 'La hiérarchie type comprend : président, vice-président, sergent d’armes, road captain, trésorier, membres, prospects.' },
          { texte: 'Les prospects doivent faire leurs preuves en RP avant d’obtenir leurs couleurs complètes.' }
        ]
      },
      {
        id: 'membres-mc',
        titre: 'Gestion des membres',
        articles: [
          { texte: 'L’entrée et la sortie d’un membre sont jouées en RP. Les listes sont tenues à jour auprès du staff.' }
        ]
      },
      {
        id: 'identite-mc',
        titre: 'Identité visuelle',
        articles: [
          { texte: 'Le gilet (cut) et le patch du club sont obligatoires lors des sorties officielles. Porter les couleurs d’un autre club est une provocation grave en RP.' }
        ]
      },
      {
        id: 'respect-mc',
        titre: 'Respect des autres organisations',
        articles: [
          { texte: 'Les MC respectent les territoires et les accords conclus avec les autres groupes.' }
        ]
      },
      {
        id: 'conflits-mc',
        titre: 'Gestion des conflits RP',
        articles: [
          { texte: 'Les conflits suivent les règles de la catégorie « Règlement illégal ».' }
        ]
      },
      {
        id: 'alliances-mc',
        titre: 'Alliances',
        articles: [
          { texte: 'Les alliances (clubs amis, support clubs) sont limitées à {{alliances_max}} et doivent être déclarées.' }
        ]
      },
      {
        id: 'dissolution-mc',
        titre: 'Dissolution',
        articles: [
          { texte: 'Un MC peut être dissous pour inactivité, à sa demande ou sur décision du staff.' }
        ]
      },
      {
        id: 'sanctions-mc',
        titre: 'Sanctions collectives',
        articles: [
          { texte: 'Les infractions commises lors d’une sortie du club peuvent entraîner une sanction collective.', important: true }
        ]
      }
    ]
  },

  /* ======================================================================
     13. RÈGLEMENT DES SCÈNES RP
     ====================================================================== */
  {
    id: 'scenes',
    titre: 'Règlement des scènes RP',
    icone: 'clapperboard',
    description: 'Comment démarrer, jouer et terminer une scène dans de bonnes conditions.',
    sections: [
      {
        id: 'initiation',
        titre: 'Initiation d’une scène',
        articles: [
          { texte: 'Toute action agressive doit être précédée d’une interaction RP claire (menace verbale, ordre, avertissement).', important: true },
          { texte: 'Une scène ne peut pas être initiée contre un joueur visiblement AFK ou en difficulté technique.' }
        ]
      },
      {
        id: 'deroulement',
        titre: 'Déroulement',
        articles: [
          { texte: 'Les participants laissent chacun s’exprimer et réagir. Le rythme de la scène doit permettre à tous de jouer.' },
          { texte: 'Un joueur extérieur ne peut pas s’imposer dans une scène sans raison RP.' }
        ]
      },
      {
        id: 'interruption',
        titre: 'Interruption et reprise',
        articles: [
          { texte: 'Une scène ne peut être interrompue que par le staff ou en cas de problème technique majeur.' },
          { texte: 'Après un crash, la scène reprend dans les conditions d’avant (voir l’article sur la déconnexion abusive).' }
        ]
      },
      {
        id: 'fin',
        titre: 'Fin d’une scène',
        articles: [
          { texte: 'Une scène est terminée lorsque les participants se séparent ou que le dénouement est clair. Il est interdit de relancer la même scène immédiatement.' },
          { texte: 'Les conséquences de la scène (blessures, pertes, arrestation) sont jouées.' }
        ]
      },
      {
        id: 'scenes-staff',
        titre: 'Scènes encadrées par le staff',
        articles: [
          { texte: 'Les scènes majeures (gros braquage, guerre déclarée, événement de ville, mort RP) peuvent être encadrées par un membre du staff.' },
          { texte: 'Le staff peut créer des événements et des scènes scénarisées auxquels les joueurs sont invités à participer.' }
        ]
      }
    ]
  },

  /* ======================================================================
     14. MORT RP
     ====================================================================== */
  {
    id: 'mort-rp',
    titre: 'Mort RP',
    icone: 'tomb',
    description: 'La mort définitive d’un personnage (Character Kill) et ses conséquences.',
    sections: [
      {
        id: 'conditions-mort',
        titre: 'Conditions de validation',
        articles: [
          { texte: 'Une mort RP n’est jamais automatique. Elle est validée uniquement si la scène le justifie (trahison majeure, conflit déclaré, décision du joueur lui-même).', important: true },
          { texte: 'Le joueur peut demander lui-même la mort RP de son personnage.' },
          { texte: 'Une demande de mort RP contre un autre joueur doit être accompagnée d’un dossier détaillé.' }
        ]
      },
      {
        id: 'autorisation',
        titre: 'Autorisation du staff',
        articles: [
          { texte: 'Toute mort RP doit être validée par un membre du staff habilité avant la scène.', important: true },
          { texte: 'Le staff peut assister à la scène pour s’assurer qu’elle se déroule correctement.' }
        ]
      },
      {
        id: 'consequences',
        titre: 'Conséquences sur le personnage',
        articles: [
          { texte: 'Le personnage est définitivement mort : son argent, ses biens, ses véhicules et ses propriétés sont perdus.' },
          { texte: 'Ses relations, son entreprise et son poste reviennent à la gestion de la direction.' }
        ]
      },
      {
        id: 'nouveau-perso',
        titre: 'Nouveau personnage',
        articles: [
          { texte: 'Un nouveau personnage peut être créé après un délai de {{delai_nouveau_perso}}.' },
          { texte: 'Le nouveau personnage doit être totalement différent de l’ancien (nom, apparence, histoire, entourage).' }
        ]
      },
      {
        id: 'anciens-biens',
        titre: 'Interdiction de récupérer les anciens biens',
        articles: [
          { texte: 'Il est interdit de transférer les biens de l’ancien personnage au nouveau, directement ou par l’intermédiaire d’un ami.', important: true },
          { texte: 'Un héritage RP peut être accordé à un proche (autre joueur) dans la limite de {{heritage_max}}, sur validation du staff.' }
        ]
      },
      {
        id: 'nlr-mort',
        titre: 'Respect de la New Life Rule',
        articles: [
          { texte: 'Le nouveau personnage ne connaît rien de la vie de l’ancien : ses ennemis, ses amis et ses secrets lui sont inconnus.', important: true },
          { texte: 'Utiliser les informations de l’ancien personnage est du metagaming.' }
        ]
      }
    ]
  },

  /* ======================================================================
     15. SANCTIONS
     ====================================================================== */
  {
    id: 'sanctions',
    titre: 'Sanctions',
    icone: 'gavel',
    description: 'Les sanctions applicables en cas d’infraction au règlement. Elles sont décidées au cas par cas par le staff.',
    sections: [
      {
        id: 'echelle',
        titre: 'Échelle des sanctions',
        tableau: {
          colonnes: ['Sanction', 'Description', 'Durée indicative'],
          lignes: [
            ['Rappel au règlement', 'Discussion avec le joueur pour lui expliquer l’erreur commise.', 'Immédiat'],
            ['Avertissement', 'Sanction écrite inscrite dans le dossier du joueur.', 'Permanent dans le dossier'],
            ['Jail administratif', 'Le personnage est placé dans une zone isolée par le staff.', '{{jail_duree}}'],
            ['Exclusion temporaire', 'Exclusion du serveur (kick) avec interdiction de reconnexion.', '{{exclusion_duree}}'],
            ['Bannissement temporaire', 'Interdiction d’accès au serveur et aux activités communautaires.', '{{ban_temp_duree}}'],
            ['Bannissement définitif', 'Exclusion définitive du serveur et du Discord.', 'Définitif'],
            ['Dissolution d’une organisation', 'Suppression d’un gang, d’une organisation ou d’un MC et retrait de ses biens.', 'Définitif ou selon décision']
          ]
        },
        articles: [
          { texte: 'Les sanctions dépendent de la gravité des faits, du contexte et des récidives. Le barème ci-dessus est indicatif.', important: true },
          { texte: 'Au-delà de {{avertissements_max}}, un bannissement temporaire est systématiquement envisagé.' }
        ]
      },
      {
        id: 'gravite',
        titre: 'Gravité des infractions',
        articles: [
          { texte: 'Infractions légères : fail RP mineur, mixing ponctuel, non-respect isolé d’une consigne.' },
          { texte: 'Infractions moyennes : metagaming, powergaming, no fear, refus de scène, cop bait.' },
          { texte: 'Infractions graves : free kill, combat logging, exploitation de bugs, harcèlement, abus de pouvoir.' },
          { texte: 'Infractions très graves : triche, duplication, discrimination, doxxing, contournement de ban — bannissement définitif possible sans avertissement préalable.', important: true }
        ]
      },
      {
        id: 'recidive',
        titre: 'Récidive et circonstances',
        articles: [
          { texte: 'La récidive aggrave la sanction. La bonne foi, la reconnaissance de l’erreur et l’ancienneté peuvent l’atténuer.' },
          { texte: 'Le staff peut cumuler plusieurs sanctions (par exemple jail et avertissement).' }
        ]
      },
      {
        id: 'contestation',
        titre: 'Contestation',
        articles: [
          { texte: 'Une sanction peut être contestée par ticket dans un délai de {{delai_contestation}}, avec des arguments et des preuves.' },
          { texte: 'La contestation est examinée par un membre du staff différent de celui qui a sanctionné. Sa décision est définitive.' }
        ]
      }
    ]
  },

  /* ======================================================================
     16. RÈGLEMENT DISCORD
     ====================================================================== */
  {
    id: 'discord',
    titre: 'Règlement Discord',
    icone: 'message',
    description: 'Règles applicables sur le serveur Discord officiel de Lunévia RP.',
    sections: [
      {
        id: 'discord-respect',
        titre: 'Respect et comportement',
        articles: [
          { texte: 'Le règlement général s’applique intégralement sur Discord : respect, absence de discrimination et de harcèlement.', important: true },
          { texte: 'Les débats doivent rester courtois. Les conflits personnels se règlent en privé ou par ticket.' }
        ]
      },
      {
        id: 'discord-salons',
        titre: 'Utilisation des salons',
        articles: [
          { texte: 'Chaque salon a une fonction : les messages doivent être postés au bon endroit.' },
          { texte: 'Le spam, le flood, les mentions abusives (@everyone, staff) et les messages en majuscules répétés sont interdits.' }
        ]
      },
      {
        id: 'discord-contenu',
        titre: 'Contenus interdits',
        articles: [
          { texte: 'Les contenus pornographiques, violents, choquants, illégaux ou haineux sont interdits.', important: true },
          { texte: 'La publicité pour d’autres serveurs ou services est interdite sans autorisation de la direction.' }
        ]
      },
      {
        id: 'discord-vocal',
        titre: 'Salons vocaux',
        articles: [
          { texte: 'Les règles d’utilisation du micro s’appliquent aussi en vocal Discord.' },
          { texte: 'L’enregistrement d’un vocal sans l’accord des participants est interdit, sauf à des fins de preuve pour le staff.' }
        ]
      },
      {
        id: 'discord-tickets',
        titre: 'Tickets',
        articles: [
          { texte: 'Les tickets sont réservés aux demandes sérieuses : signalements, candidatures, contestations, support.' },
          { texte: 'Le staff répond dès que possible ; relancer en boucle ne fait pas avancer la demande.' }
        ]
      }
    ]
  }
];
