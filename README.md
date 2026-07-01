# Portfolio SysAdmin

Portfolio personnel en une seule page, style **fenêtre macOS** avec un **terminal interactif** au centre. Aucune dépendance de build : un seul fichier HTML autonome, prêt à héberger.

## Fonctionnalités

- **Terminal interactif** dans le hero : commandes réelles (`help`, `whoami`, `ls`, `ls labo`, `projects`, `openproject <id>`, `cd <section>`, `clear`), historique navigable aux flèches ↑ / ↓
- **Titre à polices aléatoires** : chaque lettre change de police au survol de la souris et garde en mémoire la dernière utilisée
- **Stack technique en bulles physiques** : nuage de compétences avec icônes monochromes, mouvement continu et vraies collisions (les bulles se repoussent, ne se chevauchent jamais)
- **Laboratoire** : cartes de projets cliquables → modale style fenêtre macOS avec capture d'écran, technos utilisées et étapes de réalisation détaillées
- **Timeline d'expériences** façon LinkedIn (jalons reliés, postes regroupés par entreprise)
- **Cursus & certifications** avec statut (en cours / obtenu / valide jusqu'à)
- **Easter egg AFK** : après 5 minutes d'inactivité, des popups façon Windows XP apparaissent (une nouvelle toutes les minutes) ; en fermer une seule les ferme toutes

## Structure du dépôt

```
.
├── index.html          → le portfolio (tout est dedans : HTML/CSS/JS)
├── images/              → tes captures d'écran de projets (voir images/README.md)
└── README.md            → ce fichier
```

Une seule dépendance externe : les polices [Google Fonts](https://fonts.google.com/) (chargées par CDN). Tout le reste — mise en page, terminal, physique des bulles, modales — est du HTML/CSS/JS natif, sans framework.

## Personnaliser le contenu

Tout le contenu modifiable se trouve dans `index.html`. Repères utiles (cherche ces commentaires dans le fichier) :

| Section | Repère dans le fichier | Contient |
|---|---|---|
| Infos de contact | `<section id="contact">` | email, GitHub, LinkedIn |
| Profil & roadmap | `<section id="profil">` | bio, poste actuel/cible |
| Timeline expériences | `<section id="xp">` | postes, missions, dates |
| Cursus & certifications | `<section id="cursus">` | diplômes, certifs |
| `/* === DATA === */` | bloc `<script>` | `PROJ` (détail des projets), `CARDS` (cartes du Labo), `SKILLS` (bulles de compétences), `ICONS` (icônes des bulles) |

Pour ajouter ou modifier un projet du Laboratoire : ajoute une entrée dans `PROJ` (titre, fichier, technos, étapes, chemin d'image) **et** une entrée correspondante dans `CARDS` (ce qui s'affiche sur la carte avant clic).

## Ajouter tes captures d'écran

Le dossier `images/` attend 6 fichiers précis (noms exacts listés dans `images/README.md`). Tant qu'un fichier manque, un placeholder propre s'affiche à sa place — rien ne casse.

## Héberger sur GitHub Pages (gratuit)

1. Pousse ce dépôt sur GitHub (public ou privé avec Pages activé selon ton offre)
2. Va dans **Settings → Pages**
3. Source : **Deploy from a branch** → branche `main`, dossier `/ (root)`
4. **Save** — le site est en ligne quelques minutes après sur `https://<ton-pseudo>.github.io/<nom-du-repo>/`

Aucune configuration supplémentaire n'est nécessaire : `index.html` à la racine est reconnu automatiquement.

## Développement local

Aucun serveur requis — ouvre simplement `index.html` dans un navigateur. Pour un rechargement automatique pendant l'édition, un petit serveur local suffit, par exemple :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```
