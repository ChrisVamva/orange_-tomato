# Self-hosted fonts (Task 1.4)

These 7 `woff2` files are the `latin` subsets served by Google Fonts for the
exact family/weight pairs this site renders. All three families are licensed
under the SIL Open Font License 1.1, which permits embedding and redistribution
(the files themselves must not be sold on their own):

- Inter — one shared file for weights 400, 500, 700, 900
  (`inter-latin.woff2`): Google serves all four weights from a single
  byte-identical file (verified by SHA-256 and by re-reading the css2 URLs),
  so all four `@font-face` rules point at it and the browser downloads it
  once — exactly the pre-change behavior. Copyright 2016 The Inter Project
  Authors (Rasmus Andersson). License: https://scripts.sil.org/OFL
- Space Grotesk (700 only) — Copyright 2020 The Space Grotesk Project
  Authors (Florian Karsten). License: https://scripts.sil.org/OFL
- IBM Plex Mono (500, 700) — Copyright 2017 IBM Corp. License:
  https://scripts.sil.org/OFL and https://fonts.google.com/specimen/IBM+Plex+Mono/license

Only weights the browser actually renders are vendored (verified with
`document.fonts` on the homepage and an article page): Space Grotesk 400/900
were in the old Google Fonts URL but never downloaded, so they were dropped.
The full OFL 1.1 text lives at https://scripts.sil.org/OFL (canonical source).
