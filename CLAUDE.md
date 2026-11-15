# Le Grand Dou : site vitrine

Site statique (HTML, CSS, JS sans build) de l'appartement Le Grand Dou A5, Résidence Le Grand Dou, Méribel-Mottaret.
Hébergé sur GitHub Pages depuis la branche `main`, racine du dépôt.

## Structure

- `index.html` : page unique (hero, présentation, explorateur en carrousels imbriqués, vidéos, agenda, infos).
- `assets/js/data.js` : TOUT le contenu (textes FR/EN, arbre des carrousels, liens). On modifie le contenu ici, jamais dans le HTML.
- `assets/js/app.js` : saison auto (mai à août = été, sinon hiver), langue auto (appareil), carrousels, vidéos, effets.
- `assets/css/style.css` : thèmes hiver/été (variables CSS), style liquid glass.
- `assets/img/` : images WebP, chaque image existe en `nom.webp` (grand) et `nom-sm.webp` (800 px).

## Règles

- Jamais de tiret cadratin dans les textes.
- Le code de la porte et le règlement détaillé ne doivent jamais apparaître sur le site.
- Pas de bouton de réservation ni de contact : site purement informatif.
- Toute nouvelle image passe en WebP avec ses deux tailles.
- Vérifier le rendu mobile et desktop (Playwright) avant chaque push.

## Sources du contenu

- Annonce Mountain Collection (réf. MR-GDDOUA5) : description, couchages, équipements, n° d'enregistrement.
- meribel.net : liens activités, agenda, pistes, navettes, accès ; photos d'activités.
- Liens Google Maps fournis par le propriétaire pour les commerces et services.
