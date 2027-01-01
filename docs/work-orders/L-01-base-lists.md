# L-01 · Base lists

| | |
|---|---|
| Museum | Albania |
| Needs | L-00 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | no |

## Goal

Define the periods, lands, holders and sources from cited statements. Distinguish a dated object from a dated political event.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use docs/phase-a/objects.html and docs/engineering/04-implementation.md. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Define the periods, lands, holders and sources from cited statements. Distinguish a dated object from a dated political event.
3. Run the check from the project root with `node .engine/bin/museum.ts check`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Check each boundary against a dated source. Require the Met as holder for three objects. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
