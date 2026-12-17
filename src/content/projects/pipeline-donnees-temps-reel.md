---
name: 'Pipeline de données temps réel'
description: "Chaîne d'ingestion IoT temps réel en architecture médaillon : flux Kafka, data lake compatible S3, traitements batch et dashboard d'alertes."
tags: ['Data Engineering', 'Data Science']
startDate: '2026-11-01'
endDate: '2026-12-31'
---

## Objectif

Concevoir de bout en bout une chaîne de données temps réel, de l'ingestion du flux brut jusqu'au tableau de bord d'alertes.

## Architecture

- **Ingestion** : flux IoT temps réel via Apache Kafka
- **Stockage** : fichiers Parquet dans un data lake compatible S3 (MinIO)
- **Traitement** : architecture médaillon Bronze / Silver / Gold, requêtes SQL sur Parquet avec DuckDB
- **Restitution** : source de référence, moteur d'alertes temps réel et dashboard live en Python (Dash)
- **Exécution** : environnement conteneurisé Docker

## Stack

Apache Kafka, MinIO (S3), Parquet, DuckDB, Python, Dash, Docker.
