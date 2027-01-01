# L-05 · Catalogue records

| | |
|---|---|
| Museum | Albania |
| Needs | L-04 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | yes |

## Goal

Import Met catalogue records 159200, 159203 and 159205. Use country of manufacture and the exact credit line. Keep the coat’s town unset.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use docs/phase-a/objects.html and the three Met rows of the research manifest. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Import Met catalogue records 159200, 159203 and 159205. Use country of manufacture and the exact credit line. Keep the coat’s town unset.
3. Run the check from the project root with `node .engine/bin/museum.ts ingest --plan`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Compare three accession numbers, dates, materials and credits with the source files. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
