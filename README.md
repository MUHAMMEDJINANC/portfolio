# Muhammed Jinan C — Engineering Portfolio
This branch contains the static, responsive GitHub Pages portfolio. No build step or paid service is required.
- Edit `index.html` to update project details, experience, profile metrics and links.
- Edit `styles.css` for design and `main.js` for interactions.
- Replace the CV at `assets/Muhammed-Jinan-C-Resume.pdf` and the portrait at `assets/jinan-professional.webp` when needed.
The 70% and 2-year metrics were supplied by Muhammed Jinan C in December 2026; confirm accuracy before sharing. The portrait is an AI-assisted professional edit of his supplied photograph; diagrams are conceptual.
Original React source remains on `main`. The original GitHub Pages build is preserved on `backup-gh-pages-before-portfolio-refresh-2026-12-17`.


## Firebase Hosting (Spark plan)

This static site can also be deployed with Firebase Hosting, without a paid backend.
The preferred site ID is `muhammed-jinan-c`; confirm that you own the project/site in Firebase and that its billing plan is Spark. The project/site ID is not guaranteed to be available until created in Firebase.

From this deployment branch, after setting up the Spark project and a Hosting site of that ID in Firebase:

```sh
npm install -g firebase-tools
firebase login
firebase deploy --only hosting --project muhammed-jinan-c
```

If your Firebase project ID differs from the Hosting site ID, supply your actual project ID in the deploy command and update the default project in `.firebaserc`. Do not switch to Blaze or enable paid services for this static portfolio. GitHub Pages continues to serve the same content.
