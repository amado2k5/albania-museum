# L-62 · Graph

| | |
|---|---|
| Museum | Albania |
| Needs | L-09 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | no |

## Goal

Project only supported relationships. Check graph labels against the source records.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use The record store and graph plan. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Project only supported relationships. Check graph labels against the source records.
3. Run the check from the project root with `node .engine/bin/museum.ts graph:plan`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Confirm both graph counts stay below 85 percent of their respective limits. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
