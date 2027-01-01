# L-06 · Images

| | |
|---|---|
| Museum | Albania |
| Needs | L-05 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | yes |

## Goal

Review each image separately. Keep all three garment records text-only until the image terms are verified. Exclude the image for 159205.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use Met record flags and the media licence register. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Review each image separately. Keep all three garment records text-only until the image terms are verified. Exclude the image for 159205.
3. Run the check from the project root with `node .engine/bin/museum.ts check`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Count accepted and rejected files. Check every accepted image and its alternative text. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
