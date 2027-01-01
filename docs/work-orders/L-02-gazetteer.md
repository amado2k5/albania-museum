# L-02 · Gazetteer

| | |
|---|---|
| Museum | Albania |
| Needs | L-01 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | no |

## Goal

Import place records from the verified gazetteer. Keep the Durrës amphitheatre separate from the city and use the three site positions only for the sites.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use docs/engineering/04-implementation.md and the dated Albanian gazetteer. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Import place records from the verified gazetteer. Keep the Durrës amphitheatre separate from the city and use the three site positions only for the sites.
3. Run the check from the project root with `node .engine/bin/museum.ts ingest --plan`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Compare 100 priority names to the local checklist and check the three site points. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
