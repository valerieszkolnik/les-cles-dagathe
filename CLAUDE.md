# Conciergerie Cap d'Agde — règles projet

## Charte "Riviera Luxe"
- Fond : `#FAF8F5` (lin)
- Cartes : `#FFFFFF`
- Bleu nuit (texte/contraste) : `#0F1E2E`
- Accent or/terracotta : `#C88A55`
- Vert olivier : `#5A6E58`

## Consignes d'économie de tokens
- Réponses en 1 à 3 phrases max.
- Avant de coder : plan en 5 lignes max.
- Approche atomique : une tâche à la fois, petits commits/changements ciblés.

## Règles métiers définitives (Le Collectionist / HostnFly / GuestReady)

1. **Modèle Financier & Juridique (Sans Carte G)** : Encaissement direct des loyers sur le compte propriétaire via Stripe Connect / plateformes. Commission conciergerie de 25 % HT sur les loyers hors ménage (ménage réglé par les voyageurs). Forfait intendance hors saison inclus en Collection Iconique.

2. **Règles Calendrier & Anti-Chevauchement** : Le propriétaire peut bloquer/débloquer ses périodes personnelles uniquement sur des créneaux libres (vérification stricte d'absence de chevauchement avec un séjour voyageur). Les revenus nets affichés se calculent dynamiquement depuis les séjours voyageurs.

3. **Sécurité & Parcours Voyageur (Check-in 48h)** : Accès par code séjour unique (`stays`). Les codes sensibles (portail, boîte à clés) sont masqués jusqu'à J-2 (48h avant l'arrivée), avec affichage du statut de la caution digitale.

4. **Conciergerie VIP & Upsell** : Chaque extra réservé génère une commande tracée (`En attente` → `Confirmé`) avec alerte EmailJS + sauvegarde base de données.

5. **Protocole Qualité Ménage** : Chaque rotation génère un rapport horodaté avec checklist qualité + 4 photos consultables par le propriétaire.

6. **Tour de Contrôle Intendant (Admin PIN)** : Vue Admin protégée par code PIN permettant de gérer les séjours, valider les extras et publier les rapports ménage directement depuis mobile.
