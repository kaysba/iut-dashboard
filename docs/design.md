# Système de design du dashboard IUT

Ce document fixe les règles visuelles du dashboard. Les valeurs vivent dans `web/css/tokens.css` : ce fichier-ci explique d'où elles viennent et comment s'en servir. Les captures avant/après sont dans `docs/captures/design/` (mode démo uniquement).

## Le sujet

Un outil personnel qu'un étudiant de BUT Informatique ouvre plusieurs fois par jour, entre deux cours, pour répondre à trois questions : où dois-je être, qu'est-ce que je dois rendre, est-ce que mes moyennes tiennent au-dessus de 10. L'interface doit répondre en un coup d'œil, puis se faire oublier.

D'où la direction : une grille suisse, une seule famille de caractères qui porte toute la hiérarchie, très peu d'ornements. Les deux éléments propres à ce sujet sont mis en avant : la frise horaire de la journée (le vocabulaire de l'emploi du temps ADE) et la moyenne générale (le chiffre qui décide du semestre).

## Palette

Huit jetons de base. Tous les autres jetons en dérivent ou n'ont qu'un usage (danger, rangs, aurora).

| Jeton | Rôle | Clair | Sombre |
|---|---|---|---|
| `--paper` | fond, menu latéral compris | `#F5F6F8` | `#0D1219` |
| `--surface` | la carte Notes, les modales, les champs | `#FFFFFF` | `#151B24` |
| `--ink` | encre : titres, texte principal, chiffres | `#0F1E33` | `#E7ECF3` |
| `--ink-2` | texte 2 : texte courant secondaire | `#3B4A60` | `#B9C3D1` |
| `--muted` | texte 3 : méta, libellés, heures | `#5F6B7E` | `#8D99AB` |
| `--line` | filet d'1 px | `#E1E5EB` | `#252E3B` |
| `--blue` | accent : liens, focus, sélection, bouton principal | `#1B5FD6` | `#78A4F6` |
| `--orange` | urgence (aplat) ; en texte : `--orange-ink` `#A84D00` / `#FFB06B` | `#F98012` | `#FF9A3C` |

Dérivés utiles : `--hover` (survol), `--select` (élément actif du menu), `--line-2` (rail des barres), `--field` (bordure de champ, 3:1), `--red` (erreur, retard, moyenne sous 8), `--danger` (bouton de remise définitive), `--shadow-pop` (modales et menus seulement).

Règles :
- Le bleu est le seul accent. Il rappelle Moodle, comme l'orange.
- L'orange ne sert qu'à l'urgence : « maintenant » dans la frise, devoir en retard proche ou à rendre sous 3 jours, moyenne entre 8 et 10. Jamais pour décorer.
- Le rouge sert à l'erreur et au danger. L'écran de confirmation finale du dépôt reste rouge et très visible.
- L'encre `#0F1E33` est un bleu marine, pas un noir teinté : c'est la couleur d'origine du projet et elle garde le lien avec le bleu.
- Les couleurs de matières (réglage MATIERES) et d'UE (ScoDoc) n'apparaissent plus qu'en point de 8 px.

## Typographie

Une seule famille : **Schibsted Grotesk** (OFL, hébergée dans `web/fonts/`). Je la garde : c'est une grotesque de presse au dessin un peu serré, avec des chiffres qui ont du caractère en grande taille, et elle est déjà servie en local. Changer de police n'apporterait rien de mesurable.

Échelle (7 tailles) :

| Jeton | Taille | Usage |
|---|---|---|
| `--fs-xs` | 12 px | heures de la frise, mois sous la date, rangs, compteurs |
| `--fs-sm` | 13 px | méta : matière, salle, compte à rebours |
| `--fs-md` | 15 px | texte courant (14 px toléré pour le menu et les liens d'en-tête) |
| `--fs-lg` | 17 px | titres de section |
| `--fs-xl` | 22 px | date des rendus, moyennes d'UE |
| `--fs-2xl` | 30 px | titre de page (36 px pour « Bonjour … » sur l'accueil) |
| `--fs-3xl` | 56 px | moyenne générale |

Trois graisses : 400 (texte), 500 (noms, chiffres), 600 (titres). Plus de 700.

Chiffres : la moyenne générale et les moyennes d'UE sont le moment typographique de l'app. Grande taille, graisse 500, interlettrage resserré (-0,045 em à 56 px, -0,025 em à 22 px).

**Chiffres tabulaires : choix assumé.** Dans Schibsted Grotesk, la fonction `tnum` donne aussi à la virgule, au deux-points et à l'espace la largeur d'un chiffre : « 12,27 » devient « 12 , 27 » (le défaut corrigé en phase 0). On ne peut pas l'exclure en CSS. Les tabulaires ne servent donc qu'aux entiers qu'il faut aligner (jour des rendus, compteurs du menu). Les nombres à virgule restent proportionnels et sont alignés à droite.

## Grille et espacement

- Base 4 px. Échelle : 4, 8, 12, 16, 24, 32, 48 (`--s1` à `--s12`).
- Menu latéral de 220 px, contenu limité à 1160 px (`--content`), marges de page de 48 px (16 px sur mobile).
- Accueil à partir de 1280 px : une colonne de contenu et une colonne Notes de 320 px, séparées de 48 px. En dessous de 1080 px, tout passe sur une colonne.
- 48 px entre deux sections, 8 px entre un titre de section et son filet, 12 px de marge verticale dans chaque ligne de liste.
- Tout est aligné à gauche, sur le même bord que le titre de page. Seuls les chiffres de la colonne Notes et les actions sont alignés à droite.

### Accueil (1280 px)

```
┌──────────┬──────────────────────────────────────────────┬──────────────────────┐
│ ▪ IUT    │ ░░aurora░░                                   │ ┌──────────────────┐ │
│          │ Bonjour Camille                              │ │ Notes   Semestre │ │
│ Aujourd' │ Vendredi 4 déc. Prochain cours …             │ │ Moyenne générale │ │
│ Planning │ Mode démo : données fictives                 │ │ 12,27 /20   2e/57│ │
│ Ressourc │                                              │ │──────────────────│ │
│ Devoirs 4│ Ta journée                1 créneau, fin 12h │ │ • UE3.1 …  15,64 │ │
│ Notes   2│ ─────────────────────────────────────────────│ │ ▬▬▬▬▬▬▬▬|▬▬○     │ │
│ Mails   3│ │8h │   │[• SAÉ 3.01]│ ┃ │   │   │   │   │   │ │ │ • UE3.2 …  14,75 │ │
│          │ ─────────────────────────────────────────────│ │ ▬▬▬▬▬▬▬▬|▬○      │ │
│          │  8h      10h      12h  13h32   16h     18h   │ │ …                │ │
│          │                                              │ │──────────────────│ │
│          │ À rendre                     Tous les devoirs│ │ Relevé complet   │ │
│          │ ─────────────────────────────────────────────│ └──────────────────┘ │
│          │  3   TD5 – Requêtes SQL              [Déposer]│                      │
│          │ déc. • R3.07  en retard de 20 h  En retard   │                      │
│          │ ─────────────────────────────────────────────│                      │
│ ● Moodle │ DS à venir · 4                       Planning │                      │
│ ● ADE    │ ─────────────────────────────────────────────│                      │
│ Actualis │ Mails récents              Boîte de réception │                      │
│ Thème    │ ─────────────────────────────────────────────│                      │
│ Réglages │ • Scolarité IUT                         13h08 │                      │
└──────────┴──────────────────────────────────────────────┴──────────────────────┘
  filet d'1 px à droite du menu, même fond que la page
```

### Page Notes 

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Notes                                      [Semestre ▾] [Par UE|Matière] │
│ Semestre 3 · relevé de notes                     [Simuler] [Relevé PDF]  │
│                                                                          │
│ Moyenne générale        ECTS acquis    Bonus      Absences               │
│ 12,27 /20  2e/57        0 / 30         +0,10      3 h, dont 1 non just.  │
│ Promo : min 4,85  moy 11,35  max 15,85                                   │
│ ──────────────────────────────────────────────────────────────────────── │
│ • UE3.1  Réaliser                                   15,64   1er/57       │
│ 5 ECTS  Promo : min 6,70  moy 13,20  max 17,70                           │
│   R3.01   Développement web   Nouveau            coef 15      16,10      │
│   R3.02   Qualité de développement               coef 10      13,50      │
│ ──────────────────────────────────────────────────────────────────────── │
│ • UE3.2  Optimiser                                  14,75   2e/57        │
│ …                                                                        │
└──────────────────────────────────────────────────────────────────────────┘
  plus de cartes par UE ni de bordure gauche de 5 px : un point de couleur,
  un titre, des filets ; la moyenne d'UE en 22 px graisse 500
```

## Rayons

Deux valeurs, les contrôles plus petits que les panneaux :
- `--r-sm` 6 px : boutons, champs, pastilles de rang, éléments de la frise, survol des lignes.
- `--r-lg` 12 px : carte Notes, modales.

Les barres d'UE n'ont pas de rayon (traits nets de 4 px), les points sont des cercles.

## Mouvement

- Un seul moment d'entrée : au premier affichage de l'accueil dans la session, les barres d'UE se remplissent (560 ms, décalées de 40 ms) et la moyenne apparaît (480 ms). Drapeau `intro` dans `sessionStorage`.
- Ensuite, seulement des réponses à une action : ouverture de modale (fondu + échelle 0,98 vers 1, 150 ms), changement de vue, envoi du dépôt.
- L'aurora dérive en 40 s (transform seulement).
- Avec `prefers-reduced-motion`, plus aucune animation : l'aurora reste fixe, les barres sont pleines tout de suite.

## Survol et focus

- Survol : léger changement de fond (`--hover`). Pas d'ombre, pas de déplacement.
- Focus clavier : anneau de 2 px dans l'accent, décalé de 2 px (`:focus-visible`), sur tous les éléments.

## Aurora

Un halo flou fait de trois dégradés radiaux (bleu, violet, orange), à 9 % d'opacité en clair et 16 % en sombre, placé derrière l'en-tête de l'accueil. Il est aussi derrière l'écran de connexion et l'assistant de premier lancement, et nulle part ailleurs.

## Principes : ce que j'enlève et pourquoi

| Retiré | Pourquoi |
|---|---|
| Les cadres autour des sections de l'accueil (« Ta journée », etc.) | Le titre, l'espace et un filet suffisent à séparer. Un cadre par section fait « kit de cartes ». |
| Le fond blanc du menu latéral | Le menu n'est pas un panneau : même fond que la page, un filet à droite. |
| La pastille bleue de l'élément actif du menu | Le bleu est réservé aux liens et à l'action. L'élément actif est marqué par l'encre et un fond léger. |
| Les pastilles de compteur (orange plein, gris) | Un nombre suffit. Orange en texte pour les devoirs à rendre sous 7 jours, gris pour le reste. |
| Les pastilles pleines de matière (« R3.07 » sur fond teinté) | Point de couleur de 8 px + code en texte : la couleur reste repérable sans colorer la ligne. |
| Les pastilles d'état des devoirs (« En retard », « Bientôt ») | Texte coloré, sans fond : la date est déjà en couleur. |
| Les boutons « Déposer » orange pleins | Trois aplats orange criaient tous en même temps. Bouton neutre, texte et bordure orange seulement quand c'est urgent. |
| Les barres d'UE aux couleurs de chaque UE | Une barre doit dire « au-dessus ou en dessous de 10 ». Elle prend la couleur du seuil (encre, orange, rouge), l'UE garde son point de couleur. |
| Le repère de promo orange | L'orange est réservé à l'urgence. Le repère de promo devient un petit cercle gris. |
| Le bandeau « Mode démo » sur fond orange | Ce n'est pas une urgence : texte gris. |
| Les rayons de 14, 10, 9, 8, 7, 5 et 20 px | Deux valeurs avec une hiérarchie. |
| Les ombres sous les éléments ordinaires | Seules les modales et les menus flottent. |
| Les capitales espacées (« NOUVEAU », titres du dépôt) | Tic de page générée. Les titres en casse normale portent la hiérarchie. |
| Le gras 700 | Trois graisses suffisent ; la hiérarchie vient de la taille. |

## Relecture avec frontend-design

J'ai relu le plan avec la grille de la skill frontend-design : qu'est-ce qui sortirait de toute façon pour n'importe quel tableau de bord ?

1. **Le grand chiffre en guise de héros.** Le réflexe est de mettre « 12,27 » en haut de page avec un dégradé. J'ai gardé l'en-tête « Bonjour … » suivi de la frise horaire comme ouverture : la première question de l'étudiant est « où dois-je être ». La moyenne garde sa grande taille mais dans la colonne Notes.
2. **Les barres arc-en-ciel.** Mon premier jet gardait une couleur par UE sur les barres, comme tous les tableaux de bord. Je l'ai changé : la couleur suit le seuil de 10 et de 8, la règle qui compte en BUT (une UE sous 8 ne se compense pas). Le repère à 10 est un trait d'encre qui dépasse de la barre.
3. **Le grand chiffre en gras.** Les indicateurs clés sont presque toujours en 700. Ici la moyenne est en 500, très resserrée : elle se lit comme un chiffre imprimé, pas comme une tuile de KPI.
4. **Le style journal (filets partout, rayon zéro).** La consigne demande des filets, ce qui frôle ce défaut. Pour ne pas y tomber : pas de colonnes denses, des rayons de 6 et 12 px conservés, et une seule surface en relief, la carte Notes, qui reste blanche et arrondie.
5. **Le halo dégradé.** C'est un défaut classique s'il est partout. Il est imposé par la consigne, donc limité à un seul endroit par écran, très peu opaque et derrière le texte, jamais en fond de carte.
6. **Restes de modèle à ne pas ajouter.** Pas de libellé en capitales au-dessus des titres, pas de police à chasse fixe pour les petites données, pas de flèche « → » ajoutée aux liens. Le « · » de « DS à venir · 4 » et « Semestre 3 · relevé de notes » reste, car le texte ne doit pas changer.

## Contrastes mesurés

Calcul WCAG 2.1 sur les valeurs de `tokens.css`. Seuils : 4,5:1 pour le texte, 3:1 pour les grands chiffres, les bordures utiles et les éléments graphiques porteurs d'information. Les filets d'1 px sont décoratifs : ils n'ont pas de seuil.

| Paire | Usage | Seuil | Clair | Sombre |
|---|---|---|---|---|
| `--ink` sur `--paper` | texte principal | 4.5:1 | 15.49:1 | 15.83:1 |
| `--ink` sur `--surface` | texte dans la carte Notes, les modales | 4.5:1 | 16.75:1 | 14.57:1 |
| `--ink-2` sur `--paper` | texte 2 | 4.5:1 | 8.32:1 | 10.55:1 |
| `--ink-2` sur `--surface` | texte 2 sur surface | 4.5:1 | 9.00:1 | 9.71:1 |
| `--muted` sur `--paper` | texte 3 (méta) | 4.5:1 | 4.99:1 | 6.51:1 |
| `--muted` sur `--surface` | texte 3 sur surface | 4.5:1 | 5.40:1 | 5.99:1 |
| `--muted` sur `--select` | compteur du menu, élément actif | 4.5:1 | 4.52:1 | 5.16:1 |
| `--ink` sur `--select` | élément actif du menu | 4.5:1 | 14.02:1 | 12.53:1 |
| `--ink-2` sur `--hover` | ligne survolée | 4.5:1 | 7.80:1 | 9.21:1 |
| `--blue` sur `--paper` | liens | 4.5:1 | 5.31:1 | 7.55:1 |
| `--blue` sur `--surface` | liens sur surface | 4.5:1 | 5.75:1 | 6.95:1 |
| `--orange-ink` sur `--paper` | urgence en texte | 4.5:1 | 5.21:1 | 10.45:1 |
| `--orange-ink` sur `--surface` | moyenne de 8 à 10 | 4.5:1 | 5.64:1 | 9.62:1 |
| `--red` sur `--paper` | retard, erreur | 4.5:1 | 4.88:1 | 7.80:1 |
| `--red` sur `--surface` | moyenne sous 8 | 4.5:1 | 5.27:1 | 7.18:1 |
| `--green` sur `--paper` | source connectée (texte) | 4.5:1 | 4.78:1 | 8.64:1 |
| `--on-accent` sur `--blue` | bouton principal | 4.5:1 | 5.75:1 | 7.55:1 |
| `--on-orange` sur `--orange` | texte sur aplat orange | 4.5:1 | 6.71:1 | 8.21:1 |
| `--blue-ink` sur `--blue-tint` | rang au-delà du podium | 4.5:1 | 8.37:1 | 8.65:1 |
| `--rank1-ink` sur `--rank1-bg` | rang 1 | 4.5:1 | 8.09:1 | 8.85:1 |
| `--rank2-ink` sur `--rank2-bg` | rang 2 | 4.5:1 | 10.04:1 | 9.31:1 |
| `--rank3-ink` sur `--rank3-bg` | rang 3 | 4.5:1 | 7.76:1 | 7.66:1 |
| `--field` sur `--surface` | bordure de champ (utile) | 3:1 | 3.06:1 | 3.06:1 |
| `--blue` sur `--paper` | anneau de focus | 3:1 | 5.31:1 | 7.55:1 |
| `--ink-2` sur `--line-2` | barre d'UE ≥ 10 sur son rail | 3:1 | 7.80:1 | 8.77:1 |
| `--orange-ink` sur `--line-2` | barre d'UE de 8 à 10 | 3:1 | 4.89:1 | 8.68:1 |
| `--red` sur `--line-2` | barre d'UE sous 8 | 3:1 | 4.57:1 | 6.49:1 |
| `--orange-ink` sur `--paper` | ligne « maintenant » | 3:1 | 5.21:1 | 10.45:1 |
| `--line` sur `--paper` | filet décoratif (pas de seuil) | – | 1.17:1 | 1.37:1 |
| `--line` sur `--surface` | filet dans la carte | – | 1.26:1 | 1.26:1 |

Corrections faites pendant la mesure : `--select` clair éclairci (le texte gris y tombait à 4,39:1), et la ligne « maintenant » tracée en `--orange-ink` plutôt qu'en `--orange` (2,39:1 sur le fond clair).

## Toutes les pages

- `.panel` n'est plus un cadre : un filet en tête. La seule surface en relief est la carte Notes (accueil, et la demande de mot de passe des notes), plus les modales.
- Onglets et filtres : du texte, l'élément choisi sur un fond léger.
- CM, TD, TP : texte gris. Types de fichiers : l'extension en minuscules, en gris, sans pastille de couleur.
- Planning : cours sur fond de surface avec un point de matière ; les cours passés sont transparents et gris (sans opacité, pour garder le contraste).
- Dépôt : l'écran de vérification reste un bandeau rouge plein. Le ⚠ des signaux est une icône SVG.
- Mouvement : fondu de 150 ms au changement de vue ou d'onglet (seulement sur une action), ouverture de modale, apparition du résultat d'un envoi.
- Aucune couleur codée en dur hors de `tokens.css`.

## Audit web-design-guidelines

Corrigé : icônes décoratives en `aria-hidden`, `theme-color` qui suit le thème, `touch-action`, `-webkit-tap-highlight-color`, `overscroll-behavior` des modales, `translate="no"` sur la marque, `autocomplete` et `spellcheck` des champs de réglages et de collage, `text-wrap: balance` des titres, longues listes en `content-visibility`, focus visible partout (plus de `outline: 0` sans remplacement), focus jamais caché par la barre du bas sur mobile.

Volontairement ignoré :

| Règle | Pourquoi |
|---|---|
| Lien d'évitement vers le contenu | Ajouterait un texte, ce que la refonte s'interdit. À faire à part. |
| Confirmation avant « Retirer » un fichier du brouillon ou « Déconnecter » Outlook | Changement de comportement. |
| Onglets et filtres dans l'URL | Changement de comportement. |
| Alerte avant de quitter avec des saisies non enregistrées | Changement de comportement (la simulation n'est pas enregistrée, c'est dit à l'écran). |
| `type="url"` sur le champ de collage Outlook | La validation du navigateur changerait le comportement ; `inputmode="url"` seulement. |
| Spinner dans les boutons d'envoi | Les textes d'attente et la barre de progression existent déjà. |
| `tabular-nums` sur les colonnes de notes | Élargit la virgule dans Schibsted Grotesk (voir Typographie). |
| `Intl.NumberFormat` | Refactorisation sans effet visible. |
| Animer seulement `transform` pour la barre de progression | La largeur est écrite par le JS du dépôt ; coût négligeable. |
| Guillemets courbes, Title Case, « & » | Règles d'anglais ; les textes sont en français et ne changent pas. |
