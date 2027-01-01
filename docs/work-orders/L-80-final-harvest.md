# L-80 · Final harvest

| | |
|---|---|
| Museum | Albania |
| Needs | L-72 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | yes |

## Goal

Reconcile the final harvest against the opening ledger. Recheck withdrawals and new media before import.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use The final harvest declaration and opening ledger. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Reconcile the final harvest against the opening ledger. Recheck withdrawals and new media before import.
3. Run the check from the project root with `node .engine/bin/museum.ts check`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Account for every new or withdrawn row and recheck all affected pages. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
