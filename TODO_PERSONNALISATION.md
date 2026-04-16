# 📋 TODO List : Finalisation et Personnalisation du Site

Ce document récapitule toutes les modifications manuelles et les implémentations que vous, le propriétaire, devez effectuer avant la mise en ligne finale de votre site "Balades Vintage Mayenne".

---

## 1. 🖼️ Remplacement des Images (Placeholders)

Actuellement, le site utilise des images d’exemple ou répétées.

- [ ] **Bannière d'accueil (Hero)** : Remplacez `hero.png` par votre photo la plus impactante (ex: un groupe de mobylettes sous le soleil du Sud Mayenne). Assurez-vous que l'image soit bien compressée (ex: WebP ou un JPEG optimisé) pour la vitesse.
- [ ] **Flotte et Miniatures** : Mettez à jour `fleet_mobylettes.png` et `fleet_2cv.png` dans `index.html`.
- [ ] **La Page Galerie (`les-mobylettes.html`)** : Remplacez l'intégralité des sources des images (`src="..."`) pour quelles correspondent exactement à chaque description sous le survol de la souris.
- [ ] **Balises "alt" (SEO)** : Remplissez avec des mots clés vos textes alternatifs d'images (ex: `<img src="..." alt="Mobylette Peugeot 103 dans un village en Mayenne">`).

## 2. 📝 Coordonnées, Textes et Footer

Il faut retirer les informations factices du code HTML.

- [ ] **L'Adresse** : Dans `index.html` vers la section `Où nous trouver`, remplacez `[Votre adresse]` par votre point de retrait de location.
- [ ] **Numéro de téléphone** : Remplacez l'affichage `06 00 00 00 00` **ET** dans le lien caché `href="tel:+33600000000"`.
- [ ] **L'e-mail** : Remplacez l'affichage `contact@balades-vintage-mayenne.fr` **ET** dans le lien caché `href="mailto:..."`.
- [ ] **Les Réseaux Sociaux** : Mettez à jour les liens (HREF) des boutons Facebook et Instagram qui pointent actuellement vers `#`.
- [ ] **Le Footer (Bas de page)** : Mettez à jour votre **Numéro de SIRET** sur toutes les pages (`index.html` et `les-mobylettes.html`).

## 3. ⚖️ Les Documents Légaux

La location de véhicule implique une couverture stricte.

- [ ] **Contrat de location & Conditions de Vente** : Rédigez formellement ou uploadez ces documents au format `.pdf`.
- [ ] **Mise à jour des liens** : Recherchez dans `index.html` les boutons pointant vers `#contrat-location` et `#cgv` et remplacez-les par le chemin réel (ex: `href="documents/CGV_Balades_Vintage.pdf"`).

## 4. ⚙️ Intégration du Backend (Le Formulaire de Contact)

Visuellement, le formulaire est impeccable, mais il est "aveugle". Pour recevoir des emails :

- [ ] **Connecter un service d'envoi** : Ajoutez un service tiers gratuit et facile (comme **Formspree** ou **Netlify Forms**) qui captera les données, **OU** installez du code PHP si vous possédez un hébergement Apache.
- [ ] **Modifier la balise `<form>`** : Ajoutez un attribut `action="URL_DE_VOTRE_SERVICE"` et method="POST" dans la section Contact de `index.html`.
- [ ] Tester l'envoi d'un email test afin de vérifier que tous les champs (Prénom, Type de prestation, Date etc.) arrivent complets dans votre boite mail.

## 5. 🔍 Vérifications et Tests finaux

- [ ] Tester sur votre vrai smartphone (Android et iOS).
- [ ] Valider que la **Lightbox** de la page galerie s'ouvre, se ferme et change d'image en cliquant ou avec le clavier.
- [ ] Valider les temps de chargements ! Une fois vos vraies photos ajoutées au dossier, assurez-vous de passer un coup d'outil compression en ligne dessus pour que le site reste instantané.
