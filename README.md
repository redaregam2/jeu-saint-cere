# Tous chez Maury ! : sources

La branche `main` contient le jeu prêt à être installé (c'est elle que le serveur installe tout seul).
Cette branche `sources` contient de quoi le reconstruire :

- `build/` : `build_index.py` assemble `public/index.html` à partir de `base_rules.html` (moteur du jeu de plateau),
  de `src/` (interface, mini-jeux, comptes, 3D, styles) et de `newp/` (photos des persos).
  Le plateau 3D : `npx esbuild src/board3d.js --bundle --minify --format=esm --legal-comments=eof --outfile=public/js/board3d.js`
  (dépendances dans `package.json` : three, esbuild). Les chemins des scripts supposent le dossier `/home/claude/work/web3d/`.
- `tools/tests/` : tests automatiques (parties en ligne `rnet.py` / `rnetC.py`, fin de soirée `endtest.py`, captures, mesures de fluidité).
- `tools/sim/` : simulateur de parties (équilibrage).
- `tools/stickers/` : dessins des stickers (réactions, boissons, objets des mini-jeux).

Les images des cartes (PNG d'origine) ne sont pas ici : leurs versions web sont dans `main` (public/img/cards).
