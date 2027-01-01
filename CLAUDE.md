# Le Grand Dou : site vitrine

Site statique (HTML, CSS, JS sans build) de l'appartement Le Grand Dou A5, Résidence Le Grand Dou, Méribel-Mottaret.
Hébergé sur GitHub Pages depuis la branche par défaut, racine du dépôt.

## Structure

- `index.html` : page unique. Les textes français y sont aussi présents (secours sans JavaScript), identiques à `data.js`.
- `assets/js/data.js` : TOUT le contenu (`ui` textes FR/EN, `explore` arbre des carrousels, `places` carte, `rooms` plan, `pack` valise, `menus` quantités).
- `assets/js/app.js` : saison (mai à août = été), langue de l'appareil, explorateur avec adresses partageables (`#/venir/train`), recherche, galerie, plan, météo, carte, préparation du séjour.
- `assets/css/style.css` : thèmes hiver/été (variables CSS), verre liquide.
- `assets/img/` : WebP, chaque image en `nom.webp` et `nom-sm.webp`. `hero-*-fg.webp` = premier plan détouré (le titre passe derrière) ; il doit rester aligné au pixel sur `hero-*.webp`.
- `assets/vendor/` : Leaflet 1.9.4. `assets/fonts/` : Urbanist et Manrope hébergées ici.
- `sw.js` : consultation hors ligne. Changer `V` si une image est remplacée sous le même nom.

## Règles

- Jamais de tiret cadratin dans les textes.
- Le code de la porte et le règlement détaillé ne doivent jamais apparaître sur le site.
- Pas de bouton de réservation ni de contact : site purement informatif.
- Toute nouvelle image passe en WebP avec ses deux tailles.
- Vérifier le rendu mobile et desktop (Playwright) avant chaque push.

## Sources du contenu

- Fiches officielles meribel.net/apidae et les3vallees.com : commerces, horaires, accès, taxis (relevé du 1er janvier 2027 ; horaires médecin et pharmacie valables du 05/12/2026 au 17/04/2027, à mettre à jour chaque saison dans `hours`).
- Annonce Mountain Collection (réf. MR-GDDOUA5) : description, couchages, équipements, n° d'enregistrement.
- meribel.net : liens activités, agenda, pistes, navettes, accès ; photos d'activités.
- Liens Google Maps fournis par le propriétaire pour les commerces et services.
