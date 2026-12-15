# Site du règlement officiel — Lunévia RP

Site statique (HTML/CSS/JS), sans base de données ni dépendance à installer.
Il suffit de l'héberger tel quel.

## Structure

```
index.html        Structure de la page (rien à modifier en général)
style.css         Apparence du site
script.js         Fonctionnement (menu, recherche, liens, animations…)
data/config.js    ⚙️ Paramètres du serveur : nom, liens, couleurs, valeurs chiffrées, historique
data/rules.js     📜 Contenu du règlement : catégories, sous-catégories, articles, lexique
img/logo.png      Logo (provisoire, à remplacer par le logo officiel)
img/banner.png    Bannière de l'accueil (provisoire, à remplacer)
README.md         Ce fichier
```

## Installation / hébergement

- **En local** : ouvrez `index.html` dans un navigateur.
- **En ligne** : envoyez le dossier entier sur n'importe quel hébergement statique
  (GitHub Pages, Netlify, Vercel, Cloudflare Pages, o2switch, un VPS avec Nginx…).
  Aucune configuration serveur n'est nécessaire.

> La copie de lien fonctionne au mieux en HTTPS. En local, une méthode de secours est utilisée.

## Personnaliser le serveur — `data/config.js`

| Rubrique      | Contenu |
|---------------|---------|
| `serveur`     | Nom, slogan, présentation, message d'avertissement, date de mise à jour, version |
| `liens`       | Invitation Discord, lien de connexion FiveM (`fivem://connect/…`), boutique. Un lien vide masque le bouton. |
| `images`      | Chemins du logo et de la bannière |
| `couleurs`    | Violet principal, clair, foncé et noir : appliqués automatiquement à tout le site |
| `valeurs`     | Toutes les valeurs chiffrées du règlement (durées, effectifs, limites…) |
| `historique`  | Historique des mises à jour affiché sur l'accueil |

### Valeurs « à valider »

Les durées, limites et seuils non encore décidés sont centralisés dans `valeurs`.
Ils apparaissent sur le site avec un badge jaune **« à valider »**.

```js
nlr_duree: { valeur: '30 minutes', aValider: true },
```

Quand la direction a tranché : modifiez `valeur` et passez `aValider` à `false`.
Le badge disparaît et la valeur est mise à jour partout dans le règlement.

Pour utiliser une valeur dans un article, écrivez `{{nom_de_la_valeur}}` dans le texte.

## Modifier le règlement — `data/rules.js`

### Ajouter un article

```js
{ texte: 'Texte de la règle.', important: true, exemple: 'Situation fictive.' }
```

- `important` (facultatif) : met la règle en évidence.
- `exemple` (facultatif) : affiche un encadré « Exemple ».

La numérotation (`Art. 4.2.1`) est **automatique** : ajoutez, supprimez ou déplacez
des articles sans rien renuméroter.

> ⚠️ Comme les numéros sont automatiques, insérer un article au milieu décale les
> numéros suivants (et donc les liens partagés vers eux). Ajoutez de préférence
> les nouveaux articles en fin de sous-catégorie.

### Ajouter une sous-catégorie

```js
{
  id: 'mon-id-unique',
  titre: 'Titre de la sous-catégorie',
  articles: [ { texte: '…' } ]
}
```

### Ajouter une catégorie

```js
{
  id: 'nouvelle-categorie',
  titre: 'Nouvelle catégorie',
  icone: 'scale',
  description: 'Courte description.',
  sections: [ … ]
}
```

Elle apparaît automatiquement dans le menu, sur l'accueil et dans la recherche.

### Lexique et tableaux

- Lexique : `termes: [ { terme: 'Metagaming', definition: '…', exemple: '…' } ]`
- Tableau : `tableau: { colonnes: ['A', 'B'], lignes: [['a1', 'b1'], ['a2', 'b2']] }`

### Icônes disponibles

`home` · `scale` · `headset` · `book` · `users` · `briefcase` · `building` ·
`shieldStar` · `heartPulse` · `moon` · `flame` · `network` · `bike` ·
`clapperboard` · `tomb` · `gavel` · `message` · `file` · `info` · `alert` · `clock`

## Images

Remplacez simplement les fichiers en gardant les mêmes noms :

- `img/logo.png` — format carré, 512×512 px conseillé, fond transparent ou foncé.
- `img/banner.png` — format large, 1920×640 px conseillé. Un voile sombre est appliqué automatiquement pour garder le texte lisible.

Si une image est absente, le site affiche un remplacement automatique.

## Fonctionnalités

- Recherche instantanée par mot-clé (insensible aux accents). Raccourci : `/` ou `Ctrl+K`, flèches et Entrée pour naviguer.
- Menu latéral fixe, rétractable sur ordinateur et en tiroir sur mobile, avec sous-catégories dépliables.
- Sous-catégories du règlement dépliables, avec un bouton « tout replier / tout déplier ».
- Numérotation automatique, lien direct vers chaque article, copie du lien en un clic.
- Mise en évidence des règles importantes et des valeurs à valider.
- Barre de progression de lecture, bouton retour en haut, catégorie active surlignée.
- Historique des mises à jour, statistiques, accès rapide aux catégories.
- Responsive : ordinateur, tablette et téléphone.

## Partager un article

Chaque article a une adresse directe, par exemple :

```
https://votre-site.fr/#art-1-2-4
```

Le lien ouvre la page sur l'article, déplie sa sous-catégorie et le met en surbrillance.
