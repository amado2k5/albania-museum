# Albania · Graph review

Starting revision `9d7cb129d9d541c3deb39b7291647b33407c59b6`. The input contains 217 records and one projection plan. The graph revision is `476bed79cd2eb861`. The projection matched all 120 labels to their source records. It retained 12 county seat links, three garment holder links and the relationship between Scodra and Shkodër. Each target exists and each source record gives a locator.

The plan selects places, objects and the holder. It leaves out 82 sources and 15 other records. Both counts fall below 85 percent of the respective limit. The projection is a local check of the records.

The command ran on `46a64310b1f5af75627ba314506d01e02357257b`. The current graph revision matches that run.

```text
node .engine/bin/museum.ts graph:plan
### The graph of albania: 120 of 217 records

| | Loaded | At most | Limit of the database | Used |
|---|---|---|---|---|
| nodes | 120 | 170,000 | 200,000 | 0.06% |
| relationships | 16 | 340,000 | 400,000 | 0% |

| Step | Records | Loaded | Left out |
|---|---|---|---|
| Study records | 120 | 120 | 0 |

Left out: no record for a limit; 15 that no step selects; 82 source of the classes that make no node; 0 relationships to a record that is not in the graph.

Nodes: Holder 1, Object 3, Place 116.

Relationships: HELD_BY 3, RELATED_TO 1, SEAT_AT 12.
```

## Validation

[GitHub validation](https://github.com/amado2k5/albania-museum/actions/runs/53201761664) passed on `9d7cb129d9d541c3deb39b7291647b33407c59b6`. The build and accessibility checks passed.

```text
node .engine/bin/museum.ts check
All 43 checks passed.
node .engine/bin/museum.ts build
248 pages, 803 files, 0.5 s
node .engine/bin/museum.ts check:built
All 21 checks passed.
```
