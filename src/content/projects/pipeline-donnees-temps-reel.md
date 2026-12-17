---
name: 'Pipeline de données IoT temps réel'
description: "Chaîne complète d'ingestion IoT : flux Kafka, data lake S3 en architecture médaillon, moteur d'alertes temps réel, requêtes SQL sur Parquet et dashboard live."
image: '../../assets/projects/pipeline-donnees-temps-reel.jpg'
role: "Conception et développement de la chaîne complète, des producteurs au dashboard."
context: "Projet de data engineering du Master MIAGE : construire une chaîne temps réel de l'ingestion jusqu'aux alertes."
stack: ['Apache Kafka', 'MinIO (S3)', 'Parquet', 'DuckDB', 'Python', 'pandas', 'Dash', 'Docker Compose']
tags: ['Data Engineering', 'Data Science']
startDate: '2026-11-01'
endDate: '2026-12-31'
---

## L'objectif

Construire de bout en bout une chaîne de données temps réel, de l'ingestion du flux brut jusqu'au tableau de bord d'alertes — en traitant les quatre extensions du sujet : ingestion multi-sources, réaction aux événements critiques, traitement batch sur le data lake, et interrogation SQL du lake.

Le cas simulé : un parc de **trois capteurs** (salle serveurs, open space, entrepôt) qui remontent température et humidité chaque seconde.

## L'architecture

```
producer.py ─────────┐
  1 mesure/s         ├──► Kafka ──► datalake_writer.py ──► MinIO (S3)
reference_producer.py┘   (topics)         micro-batch         bronze-lake
  fiches capteurs                         100 msg / 10 s          │
        │                                                         │
        └──► alert_engine.py ──► topic "alerts" ──► dashboard.py  │
               jointure flux + référentiel            Dash live   │
                                                                  ▼
                                              batch_analysis.py
                                         bronze ──► silver ──► gold
                                                                  │
                                                      sql_query.py (DuckDB)
```

L'infrastructure tourne sous **Docker Compose** : Zookeeper, Kafka (Confluent 7.5) et MinIO.

## Ingestion multi-sources

Deux producteurs alimentent deux topics de natures différentes :

- **`raw_data_stream`** — le flux rapide : une mesure par seconde et par capteur. Le producteur injecte volontairement **5 % de valeurs anormales** (pics de chaleur) pour pouvoir éprouver le moteur d'alertes.
- **`sensor_reference`** — le référentiel lent : la fiche de chaque capteur (salle, bâtiment, seuils min/max de température et d'humidité), republiée toutes les 60 secondes, avec des modifications occasionnelles de seuil pour simuler l'intervention d'un technicien.

## Stockage : data lake en architecture médaillon

`datalake_writer.py` consomme le flux et écrit dans MinIO par **micro-batchs** (100 messages ou 10 secondes, au premier atteint), au format **Parquet** partitionné.

| Couche | Contenu |
|---|---|
| **Bronze** | mesures brutes, telles qu'elles arrivent |
| **Silver** | données nettoyées : doublons retirés, valeurs physiquement impossibles écartées |
| **Gold** | agrégats métier : statistiques par capteur et par heure (min, max, moyenne, volume), nombre de dépassements de seuil |

## Moteur d'alertes temps réel

`alert_engine.py` est la pièce la plus intéressante : il lit **les deux topics à la fois** et réalise une jointure flux / référentiel en mémoire. Chaque mesure est enrichie de la fiche de son capteur, puis évaluée contre trois règles :

1. température au-dessus du seuil max ou en dessous du seuil min **propre au capteur**
2. humidité au-dessus du seuil du capteur
3. **hausse brutale** : +5 °C par rapport à la moyenne des 5 dernières mesures du même capteur

Cette troisième règle s'appuie sur une fenêtre glissante (`deque(maxlen=5)` par capteur) : elle détecte une dérive rapide même quand la valeur absolue reste sous le seuil. Les alertes sont republiées dans un topic **`alerts`**, que le dashboard consomme.

## Interrogation SQL du data lake

Le sujet proposait Hive. J'ai retenu **DuckDB** : Hive impose un metastore, une base et une configuration Docker conséquente, là où DuckDB interroge directement les Parquet stockés en S3 après un simple `pip install`, avec l'extension `httpfs` et le partitionnement Hive activé.

```sql
SELECT device_id, COUNT(*) AS nb, ROUND(AVG(temperature), 2) AS temp_moy
FROM read_parquet('s3://bronze-lake/**/*.parquet', hive_partitioning = true)
GROUP BY device_id ORDER BY device_id
```

## Dashboard live

`dashboard.py` (Dash) affiche les mesures en continu et le fil des alertes consommées depuis le topic `alerts`.

## Stack

Apache Kafka (Confluent 7.5), Zookeeper, MinIO (S3), Parquet, DuckDB, Python, pandas, Dash, Docker Compose.
