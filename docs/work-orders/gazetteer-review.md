# Albania · L-02 gazetteer review

The starting revision is `3cd44182b41f6a338e3a98c6aec7779128fd0b34` with engine `6a272999af712b5136d8f22528cb41ae230a1fd4`. The evidence folder `albania-l02-evidence` on LaCie holds the original responses and the local manifest. On 1 January 2027 all 31 files matched their recorded lengths and SHA-256 digests.

## Priority names

The local checklist is provisional. It selects 12 county seats, 50 towns and 38 other settlements from the county tables in Law 100/2026. The Wikidata query used country Q222, an Albanian label, a settlement type, a GeoNames identifier and a point. The query returned 895 rows for 867 distinct items. These figures describe the selected query, not a census.

| Input | SHA-256 |
|---|---|
| settlements.json | d1a498c93f377d1eb5d3d26a3ee404b6556db7e0f2a216fd06f9def06ea5dabf |
| priority-checklist.json | 14413be094ab37b055878b9319bfd40a4ae2c37d71f242869dac74419e9a6d6d |
| priority-100.json | e9d4e4d3c9b6956dda804dab73d5954d338d403bb484fa5ffdab007da8433619 |

All 100 names, counties, law pages and priority categories matched the checklist in order. All 100 Wikidata identifiers were distinct. All 12 seat positions agreed with the existing GeoNames records. The other 88 points use P625. All 100 points fall inside the corresponding 2021 reference polygons. The polygons predate the 2026 law.

## Archaeological sites

The National Tourism Agency provides the descriptions. The museum uses original prose and cites the agency as a reference. Wikidata provides the Albanian labels. The published coordinates below identify approximate site locations, in latitude and longitude. The last column gives the rounded distance from the corresponding study lead in the implementation notes.

| Site | Label revision | Location source | Point | Distance |
|---|---|---|---|---|
| Apollonia | Q505703 at 2577778243 | Vici 2109 | 40.721672, 19.472658 | 33 m |
| Butrint | Q188694 at 2558309558 | GeoNames 363394, revision 9 | 39.74613, 20.02121 | 85 m |
| Amphitheatre of Durrës | Q779868 at 2491551653 | Vici 4130 | 41.312191, 19.445263 | 22 m |

Vici location metadata is CC0. GeoNames is credited under CC BY 4.0. The alternate Apollonia point was 766 m from the lead. The Wikidata Butrint point was 1,323 m from the lead and outside the mapped site. The markers identify the archaeological sites only. Durrës retains its separate county-seat coordinates. The sacred way and sanctuary require independent evidence.

The first attempt at `node .engine/bin/museum.ts ingest --plan` returned `the museum has no ingest/order.json`. The museum now uses the engine’s selected-record importer at the places stage. Existing shards use the engine’s numeric suffix so the importer can see the county references. The full places importer would also require an entity harvest, compact index and manifest-listed priority file.

The plan returned the following output.

```text
priority-places: lines: 2 new, 0 changed, 0 as before, 0 taken back, 0 not finished; records: 88 given, 88 to write, 0 to remove
This was a plan: nothing was written but ingest/reports/manifest.md.
```

Each planned row matched the corresponding checked name, county code, Wikidata ID and point. The two manifest lines cover the original query and its derived index. The original source files remain outside Git. The 2021 geoBoundaries ADM1 outlines, boundary ID ALB-ADM1-10019604, provide the reference shapes for these checks. [Source metadata](https://www.geoboundaries.org/api/current/gbOpen/ALB/ADM1/)

## Import and checks

The imported shard matched the plan byte for byte. The engine wrote 88 records and removed none. The existing 12 seats remain in their own shard. With the three archaeological sites and 12 county records there are 115 places in all.

The first source check identified an unsorted source shard and an outdated screening mark and graph plan. The import then identified the missing Wikidata source record. After sorting the shard, adding the source record and refreshing the graph and screening reports, the four targeted checks passed.

```text
0 Wikidata numbers of this museum stand in a private list.
All 4 checks passed.
```

The four checks covered private lists, schema, sources and graph. The graph plan contains 119 nodes and 15 relationships across 149 museum records. Batch 4 of the groundwork brought the local file count to 43, with 138 queue subjects still without a dedicated file. The selected import leaves the wider harvest for separate review.
