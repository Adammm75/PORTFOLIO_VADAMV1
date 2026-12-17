---
name: 'Data Visualisation — Ligue 1 2024/2025'
description: "Analyse des performances des clubs de Ligue 1 sur 306 matchs : classement recalculé, onze graphiques commentés et deux visualisations interactives Plotly."
image: '../../assets/projects/tp-dataviz-ligue1.jpg'
role: "Choix de la problématique, traitement des données, production et interprétation des graphiques."
context: "TP de data visualisation du Master 2 MIAGE, sur les 306 matchs de Ligue 1 2024-2025."
stack: ['Python', 'pandas', 'Matplotlib', 'Seaborn', 'Plotly', 'Jupyter']
tags: ['Data Science', 'Business Intelligence']
startDate: '2026-11-01'
endDate: '2026-11-30'
---

## Le contexte

Travail pratique de data visualisation du **Master 2 MIAGE** à l'Université Paris Nanterre. L'exercice demandait un rapport complet : une problématique, un jeu de données réel, du code exécutable, et surtout une **interprétation écrite sous chaque graphique**.

Sujet retenu : les performances des clubs de **Ligue 1 sur la saison 2024-2025**, à partir des 306 matchs de la saison.

## Les données

| | |
|---|---|
| Volume | 306 matchs, 6 colonnes utiles |
| Source | [football-datasets](https://github.com/datasets/football-datasets/tree/main/datasets/ligue-1) (données d'origine : football-data.co.uk) |
| Licence | ODC-PDDL |
| Traitement | Extrait des colonnes utiles, **sans aucune donnée inventée** |

Le classement et les agrégats mensuels ne sont pas repris d'une source externe : ils sont **recalculés à partir des 306 matchs**, ce qui permet de vérifier chaque chiffre.

## La démarche

Le rendu principal est un notebook Jupyter qui enchaîne problématique, description des données, code, graphiques et interprétations, puis une synthèse générale.

### Classement recalculé

![Classement de la Ligue 1 2024-2025 recalculé à partir des 306 matchs](/static/tp-dataviz-ligue1/01_classement.jpg)

Le Paris SG termine à 84 points avec 92 buts marqués et 35 encaissés, soit 2,71 buts par match pour 1,03 encaissé.

### Relation entre buts marqués et points obtenus

![Nuage de points reliant les buts marqués aux points obtenus, avec droite de régression](/static/tp-dataviz-ligue1/06_relation_buts_points.jpg)

La relation est nettement linéaire. Les écarts à la droite de régression sont les cas intéressants : Lens obtient plus de points que son volume de buts ne le laisserait attendre, ce qui renvoie à la solidité défensive plutôt qu'à l'attaque.

### Corrélations entre indicateurs

![Matrice de corrélation entre les indicateurs de performance des clubs](/static/tp-dataviz-ligue1/07_heatmap_correlations.jpg)

### Domicile et extérieur

![Répartition des résultats à domicile et à l'extérieur](/static/tp-dataviz-ligue1/03_resultats_domicile_exterieur.jpg)

### Dispersion par club

![Boîtes à moustaches des buts marqués par club](/static/tp-dataviz-ligue1/05_boxplot_buts_clubs.jpg)

### Évolution sur la saison

![Évolution mensuelle du nombre de buts marqués](/static/tp-dataviz-ligue1/04_evolution_mensuelle.jpg)

## Visualisations interactives

Deux graphiques **Plotly** hors-ligne complètent les visuels statiques :

- [Profil des clubs (interactif)](/static/tp-dataviz-ligue1/10_profil_clubs_interactif.html)
- [Évolution des buts (interactif)](/static/tp-dataviz-ligue1/11_evolution_buts_interactif.html)

## Un choix assumé

Le sujet invitait à produire une carte. Je ne l'ai pas fait, et je l'explique dans le rapport : avec 18 clubs répartis sur la France, une carte choroplèthe aurait surtout traduit **la taille des régions, pas la performance sportive**. C'était une visualisation trompeuse — la section « limites » du notebook développe ce raisonnement.

## À télécharger

- [Notebook complet (.ipynb)](/static/tp-dataviz-ligue1/MEKKIOU_Adam_Rapport_TP_DataViz_Ligue1.ipynb) — code, graphiques et interprétations
- [Les 306 matchs (.csv)](/static/tp-dataviz-ligue1/Ligue1_2024_2025_306_matchs.csv)
- [Classement recalculé (.csv)](/static/tp-dataviz-ligue1/classement_calcule_2024_2025.csv)
- [Buts par mois (.csv)](/static/tp-dataviz-ligue1/buts_par_mois_2024_2025.csv)

## Stack

Python, pandas, Matplotlib, Seaborn, Plotly, Jupyter.
