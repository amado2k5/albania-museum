# L-52 · Modern violence

| | |
|---|---|
| Museum | Albania |
| Needs | L-09 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | yes |

## Goal

Apply the protection rules to modern violence. Keep unsupported named allegations out of the record.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use Queue 69 and the approved screening report. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Apply the protection rules to modern violence. Keep unsupported named allegations out of the record.
3. Run the check from the project root with `node .engine/bin/museum.ts check`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Check each proposed event against the dated evidence and the screening result. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
