---
name: "Plateforme de gestion d'auto-école — B2D Conduite"
description: "Site vitrine et plateforme de gestion pour une auto-école certifiée Qualiopi : 7 formations, inscription en ligne, espaces élève, moniteur et administrateur."
role: "Conception et développement du site vitrine et des trois espaces authentifiés, jusqu'aux tests end-to-end."
context: "Auto-école certifiée Qualiopi à Montigny-lès-Cormeilles, dont les élèves devaient téléphoner pour connaître formations et tarifs."
stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma ORM', 'MySQL', 'AWS S3', 'API Claude', 'Playwright', 'GitHub Actions']
links: [{ label: 'Voir le site', href: 'https://b2-d-conduite-auto-ecole-tihj.vercel.app' }]
tags: ['Sites Clients', 'Développement Full Stack', 'Intelligence Artificielle']
image: '../../assets/projects/b2d-conduite.png'
link: 'https://b2-d-conduite-auto-ecole-tihj.vercel.app'
startDate: '2026-07-01'
endDate: '2026-11-30'
---

## Le contexte

Auto-école certifiée Qualiopi à Montigny-lès-Cormeilles (95). Les élèves devaient appeler ou passer à l'agence pour comprendre les formations, les prérequis et les prix.

## Le défi

Rendre l'offre lisible en ligne et permettre une inscription sans passer un seul appel — puis gérer derrière la vie quotidienne de l'auto-école.

## La solution — côté public

Un site clair où chaque élève trouve sa formation, son tarif et s'inscrit en ligne.

- 7 formations avec chacune sa page : permis B manuel et automatique, conduite accompagnée et supervisée, perfectionnement, code de la route, voiture sans permis
- Inscription en ligne accessible depuis toutes les pages
- Mise en avant des atouts : Qualiopi, paiement en 3 fois, code illimité en ligne
- Référencement local pour ressortir sur « auto-école » autour de Montigny-lès-Cormeilles
- Site rapide et 100 % adapté mobile

## La solution — côté gestion

Trois espaces authentifiés, conçus à partir de l'analyse des besoins de chaque profil :

- **Élève** : réservation de leçons en ligne, suivi de progression, documents
- **Moniteur** : planning, comptes rendus de leçons **générés par IA** via l'API Claude
- **Administrateur** : gestion des élèves et des formations, facturation PDF

## Qualité

Tests end-to-end avec Playwright et intégration continue via GitHub Actions.

## Stack

Next.js, TypeScript, Tailwind CSS, Prisma ORM, MySQL, AWS S3, API Claude, Playwright, GitHub Actions, déploiement Vercel, données structurées pour Google.
