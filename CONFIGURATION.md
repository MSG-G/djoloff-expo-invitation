# Djoloff Expo — mise à jour de l’invitation

## Fonctionnalités livrées
Invitation en français, menu mobile, catalogue de produits, fiches accessibles et galeries, recherche des exposants par nom ou produit, filtres par catégorie, fiches d’exposants avec leurs seuls produits, partage de l’invitation et espace Google Forms. Les prix, contacts, programme, FAQ, itinéraire et calendrier apparaissent uniquement lorsqu’ils sont renseignés. Le bouton fixe de confirmation mobile apparaît uniquement avec un formulaire disponible.

## Informations officielles à fournir
Date et horaires, lieu et adresse, logo, photos et image de partage, produits, exposants, programme éventuel, contacts, liens sociaux, adresse publique et les liens Google Forms. La date et le lieu affichent « À annoncer » dans l’intervalle.

## Emplacements à modifier
- `src/data/event.ts` : `eventConfig` contient les informations officielles, les liens Google Forms (`googleFormEmbedUrl`, `googleFormPublicUrl`), les contacts et la FAQ. Les listes `officialProducts` et `officialExhibitors` contiennent le catalogue officiel. Un produit d’exposant porte son `exhibitorId` ; un produit Djoloff Relax n’en porte pas.
- `src/data/demo.ts` : exemples et photos de démonstration, réservés à l’aperçu de développement. La publication les masque automatiquement.
- `src/styles.css` : couleurs et typographies centralisées.
- Images : ajouter les photos officielles aux ressources du projet et remplacer les URL. `logo` remplace le nom typographique ; `shareImage` accepte l’URL HTTPS de l’image officielle ; le favicon pourra être remplacé lorsque le logo est fourni.
- Dates au format `AAAA-MM-JJ`, heures `HH:mm`, fuseau `Africa/Dakar` pour le Sénégal. Le fichier calendrier utilise les heures locales, le lieu et l’adresse publique configurés. Pour un événement sur plusieurs jours, renseigner les dates de début et fin et ranger les activités par leur champ `day`.

## Connecter et vérifier Google Forms
1. Ouvrir le formulaire officiel dans Google Forms. Depuis **Envoyer** (ou **Publier** selon l’interface), copier le lien public dans `googleFormPublicUrl`.
2. Choisir l’icône **<>**, puis copier uniquement l’adresse `src` du cadre d’intégration dans `googleFormEmbedUrl`, et non le code HTML complet. Le lien public reste la solution de secours. Si seul ce lien est fourni, l’invitation affiche un bouton vers Google Forms.
3. Ouvrir le lien dans une fenêtre privée. Vérifier que les invités peuvent répondre sans accès au compte de l’organisation ; ajuster les restrictions du formulaire si nécessaire.
4. Faire une réponse de test avec des données clairement identifiées comme test, puis vérifier qu’elle apparaît dans l’onglet **Réponses** de Google Forms. Le formulaire intégré confirme la présence seulement après une réponse positive du script Google.
5. Dans **Réponses**, cliquer sur l’icône Google Sheets pour relier le formulaire à une feuille de suivi.

Le test d’enregistrement d’une réponse réelle reste à faire après réception et configuration du formulaire officiel. Le partage utilise `publicUrl` si fourni, sinon l’adresse courante : renseigner l’adresse publiée avant de diffuser l’invitation.
## Activer le formulaire intégré

1. Dans le Google Form actuel, conservez les trois questions existantes. Passez la question sur les dates en **Cases à cocher** et conservez ses quatre libellés actuels. Passez la question sur les accompagnants en **Liste déroulante**, avec les nombres de 0 à 10. Les libellés existants « je viendrai seul(e) », « 1 personne » et « 2 personnes » sont aussi pris en charge. Gardez la question du nom en **Réponse courte** ou **Paragraphe**. Modifiez les questions en place pour conserver leurs identifiants.
2. Depuis votre compte organisateur, créez un projet Google Apps Script et copiez le contenu de `integrations/google-rsvp.gs`. Dans les propriétés du script, ajoutez `RSVP_FORM_ID` avec l’identifiant de l’URL **d’édition** du formulaire, entre `/d/` et `/edit`. Ajoutez `RSVP_SCRIPT_SECRET` avec une valeur longue et aléatoire.
3. Déployez le script comme application web, avec exécution sous votre compte et accès **Tout le monde**. Le script vérifie le secret pour accepter uniquement les appels autorisés. Autorisez l’accès au formulaire depuis le compte organisateur.
4. Configurez côté serveur `RSVP_SCRIPT_URL` avec l’URL de déploiement qui se termine par `/exec` et `RSVP_SCRIPT_SECRET` avec le même secret. En local, placez-les dans `.env.local` et lancez `node --env-file=.env.local ./node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4179`. Sur Netlify, ajoutez les deux valeurs dans les variables d’environnement du projet, avec la portée Functions si disponible, puis lancez un déploiement. Le fichier `netlify.toml` configure la compilation. Le lien de partage et son image utilisent automatiquement l’adresse de production fournie par Netlify.
5. Faites une confirmation de test depuis l’invitation. Vérifiez le message de succès et la nouvelle ligne dans l’onglet **Réponses** de Google Forms.
