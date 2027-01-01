# L-55 · Burials and collections

| | |
|---|---|
| Museum | Albania |
| Needs | L-05 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | yes |

## Goal

Place the visitor notice before the burial account. Distinguish excavated totals from the number at a given period.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use Queue 2 and 9 and docs/engineering/05-editorial-frames.md. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Place the visitor notice before the burial account. Distinguish excavated totals from the number at a given period.
3. Run the check from the project root with `node .engine/bin/museum.ts check`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Verify the 200 and 400 figures and the scope of every catalogue entry. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
