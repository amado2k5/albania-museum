# L-09 · Gaps and flags

| | |
|---|---|
| Museum | Albania |
| Needs | L-08 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | no |

## Goal

Review the import report against all queue subjects. A lead cannot close a question without direct evidence.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use groundwork/gap-queue.md and the import reports. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Review the import report against all queue subjects. A lead cannot close a question without direct evidence.
3. Run the check from the project root with `node .engine/bin/museum.ts check`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Account for all 150 subjects and record the unresolved questions. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
